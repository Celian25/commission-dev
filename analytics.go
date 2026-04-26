package main

import (
	"bytes"
	"encoding/csv"
	"fmt"
	"os"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

type ApplicantBySpeciality struct {
	SpecialityName string `json:"speciality_name"`
	Faculty        string `json:"faculty"`
	ApplicantCount int    `json:"applicant_count"`
}

func (a *App) ApplicantBySpecialityAnalytics(year int) ([]*ApplicantBySpeciality, error) {
	query := `SELECT
    s.name AS название_специальности,
    s.faculty AS факультет,
    COUNT(ac.person_id) AS число_абитуриентов
FROM applicant_choice ac
         JOIN speciality s ON ac.spec_id = s.spec_id
JOIN public.applicant a on a.person_id = ac.person_id
WHERE extract(YEAR FROM a.date) = $1
GROUP BY s.spec_id, s.name, s.faculty
ORDER BY число_абитуриентов DESC
`
	rows, err := a.db.QueryContext(a.ctx, query, year)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var applicantsBySpeciality []*ApplicantBySpeciality
	for rows.Next() {
		var applicantBySpeciality *ApplicantBySpeciality = &ApplicantBySpeciality{}
		if err := rows.Scan(&applicantBySpeciality.SpecialityName, &applicantBySpeciality.Faculty, &applicantBySpeciality.ApplicantCount); err != nil {
			return nil, err
		}
		applicantsBySpeciality = append(applicantsBySpeciality, applicantBySpeciality)
	}
	return applicantsBySpeciality, nil
}

type EnrolledMiddleScore struct {
	SpecialityName string `json:"speciality_name"`
	MiddleScore    int    `json:"middle_score"`
}

func (a *App) EnrolledMiddleScoreAnalytics(year int) ([]*EnrolledMiddleScore, error) {
	query := `SELECT
    s.name AS speciality_name,
    ROUND(AVG(e.total_score)) AS avg_score
FROM enrollments en
         JOIN speciality s ON s.spec_id = en.speciality_id
         JOIN (
    SELECT
        e.person_id,
        ac.spec_id,
        LEAST(SUM(e.score), 300) AS total_score
    FROM exam e
             JOIN applicant_choice ac
                  ON ac.person_id = e.person_id
    GROUP BY e.person_id, ac.spec_id
) e ON e.person_id = en.applicant_id
    AND e.spec_id = en.speciality_id
JOIN public.applicant a on a.person_id = en.applicant_id
WHERE en.type IN (0, 1) AND extract(YEAR FROM a.date) = $1
GROUP BY s.spec_id, s.name
ORDER BY avg_score DESC`

	var results []*EnrolledMiddleScore
	rows, err := a.db.QueryContext(a.ctx, query, year)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	for rows.Next() {
		var enrolledMiddleScore *EnrolledMiddleScore = &EnrolledMiddleScore{}
		if err := rows.Scan(&enrolledMiddleScore.SpecialityName, &enrolledMiddleScore.MiddleScore); err != nil {
			return nil, err
		}
		results = append(results, enrolledMiddleScore)
	}
	return results, nil
}

type PaidEnrolledApplicants struct {
	SpecialityName string `json:"speciality_name"`
	ApplicantCount int    `json:"applicant_count"`
}

func (a *App) PaidEnrolledApplicantsAnalytics(year int) ([]*PaidEnrolledApplicants, error) {
	query := `SELECT
    s.name AS speciality_name,
    COUNT(e.applicant_id) AS paid_applicants
FROM enrollments e
         JOIN speciality s ON s.spec_id = e.speciality_id
JOIN public.applicant a on a.person_id = e.applicant_id
WHERE e.type = 1 AND extract(YEAR FROM a.date) = $1
GROUP BY s.spec_id, s.name
ORDER BY paid_applicants DESC`

	rows, err := a.db.QueryContext(a.ctx, query, year)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var applicantsBySpeciality []*PaidEnrolledApplicants
	for rows.Next() {
		var applicantBySpeciality *PaidEnrolledApplicants = &PaidEnrolledApplicants{}
		if err := rows.Scan(&applicantBySpeciality.SpecialityName, &applicantBySpeciality.ApplicantCount); err != nil {
			return nil, err
		}
		applicantsBySpeciality = append(applicantsBySpeciality, applicantBySpeciality)
	}

	return applicantsBySpeciality, nil
}

type AnalyticsExportRequest struct {
	Headers []string   `json:"headers"`
	Values  [][]string `json:"values"`
}

func (a *App) CSVExportAnalytics(req *AnalyticsExportRequest) ([]string, error) {
	if req == nil {
		return nil, fmt.Errorf("request is nil")
	}

	var buf bytes.Buffer
	writer := csv.NewWriter(&buf)

	if len(req.Headers) > 0 {
		if err := writer.Write(req.Headers); err != nil {
			return nil, err
		}
	}

	for _, row := range req.Values {
		if err := writer.Write(row); err != nil {
			return nil, err
		}
	}

	writer.Flush()

	if err := writer.Error(); err != nil {
		return nil, err
	}

	data := buf.Bytes()

	path, err := runtime.SaveFileDialog(a.ctx, runtime.SaveDialogOptions{
		Title:           "Export analytics",
		DefaultFilename: "analytics.csv",
		Filters: []runtime.FileFilter{
			{
				DisplayName: "CSV Files (*.csv)",
				Pattern:     "*.csv",
			},
			{
				DisplayName: "All Files",
				Pattern:     "*",
			},
		},
	})

	if err != nil {
		return nil, err
	}

	if path == "" {
		return nil, nil
	}

	if err := os.WriteFile(path, data, 0644); err != nil {
		return nil, err
	}

	return splitLines(string(data)), nil
}

func splitLines(s string) []string {
	if s == "" {
		return []string{}
	}

	lines := make([]string, 0)
	current := ""

	for _, r := range s {
		if r == '\n' {
			lines = append(lines, current)
			current = ""
			continue
		}
		current += string(r)
	}

	if current != "" {
		lines = append(lines, current)
	}

	return lines
}
