package main

import (
	"comission/ent"
	"comission/ent/applicant"
	"comission/ent/applicantchoice"
	"comission/ent/contract"
	"comission/ent/exam"
	"comission/ent/region"
	"comission/ent/speciality"
	"fmt"
	"log"
	"strconv"
	"time"
)

type ApplicantsResponse struct {
	Applicants []*ent.Applicant `json:"applicants"`
	Total      int              `json:"total"`
}

type SubjectsResponse struct {
	Subjects     []string           `json:"subjects"`
	SubjectsData []SubjectInfoShort `json:"subjectsData"`
}

type SubjectInfoShort struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
}

type SpecialitiesResponse struct {
	Specialities []string `json:"specialities"`
}

func (a *App) GetApplicants(page int, pageSize int, search string) (ApplicantsResponse, error) {
	offset := (page - 1) * pageSize
	query := a.client.Applicant.Query().
		Where(applicant.Not(
			applicant.HasEnrollments())).
		WithRegion().
		WithRegistrar().
		WithContract().
		WithExams(func(q *ent.ExamQuery) {
			q.WithSubject()
		}).
		WithChoices(func(q *ent.ApplicantChoiceQuery) {
			q.WithSpeciality()
		})
	if search != "" {
		if searchNum, err := strconv.Atoi(search); err == nil {
			query = query.Where(applicant.ID(searchNum))
		} else {
			query = query.Where(applicant.NameContainsFold(search))
		}
	}
	total, err := query.Count(a.ctx)
	if err != nil {
		return ApplicantsResponse{}, err
	}
	applicants, err := query.Offset(offset).Limit(pageSize).All(a.ctx)
	if err != nil {
		return ApplicantsResponse{}, err
	}
	return ApplicantsResponse{
		Applicants: applicants,
		Total:      total,
	}, nil
}

func (a *App) GetApplicantsBySpeciality(specialityName string) (ApplicantsResponse, error) {
	query := a.client.Applicant.Query().
		Where(applicant.Not(
			applicant.HasEnrollments())).
		WithRegion().
		WithRegistrar().
		WithContract().
		WithExams(func(q *ent.ExamQuery) {
			q.WithSubject()
		}).
		WithChoices(func(q *ent.ApplicantChoiceQuery) {
			q.WithSpeciality()
		})
	query = query.Where(applicant.HasChoicesWith(applicantchoice.HasSpecialityWith(speciality.NameEQ(specialityName))))
	applicants, err := query.All(a.ctx)
	if err != nil {
		return ApplicantsResponse{}, err
	}
	return ApplicantsResponse{
		Applicants: applicants,
		Total:      len(applicants),
	}, nil
}

func (a *App) GetSubjects() (SubjectsResponse, error) {
	subjects, err := a.client.Subject.Query().All(a.ctx)
	if err != nil {
		return SubjectsResponse{}, err
	}
	result := make([]SubjectInfoShort, len(subjects))
	for i, s := range subjects {
		result[i] = SubjectInfoShort{ID: s.ID, Name: s.Name}
	}
	return SubjectsResponse{SubjectsData: result}, nil
}

func (a *App) GetSpecialities() (SpecialitiesResponse, error) {
	specialities, err := a.client.Speciality.Query().All(a.ctx)
	if err != nil {
		return SpecialitiesResponse{}, err
	}
	names := make([]string, len(specialities))
	for i, s := range specialities {
		names[i] = s.Name
	}
	return SpecialitiesResponse{Specialities: names}, nil
}

type RegionsResponse struct {
	Regions []string `json:"regions"`
}

func (a *App) GetRegions() (RegionsResponse, error) {
	regions, err := a.client.Region.Query().All(a.ctx)
	if err != nil {
		return RegionsResponse{}, err
	}
	names := make([]string, len(regions))
	for i, r := range regions {
		names[i] = r.RegionName
	}
	return RegionsResponse{Regions: names}, nil
}

type RegistrarInfo struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
}

type RegistrarsResponse struct {
	Registrars []RegistrarInfo `json:"registrars"`
}

func (a *App) GetRegistrars() (RegistrarsResponse, error) {
	registrars, err := a.client.Registrar.Query().All(a.ctx)
	if err != nil {
		return RegistrarsResponse{}, err
	}
	infos := make([]RegistrarInfo, len(registrars))
	for i, r := range registrars {
		infos[i] = RegistrarInfo{
			ID:   r.ID,
			Name: fmt.Sprintf("%s %s", r.Name, r.Surname),
		}
	}
	return RegistrarsResponse{Registrars: infos}, nil
}

type SpecialityChoice struct {
	Speciality string `json:"speciality"`
	Priority   int    `json:"priority"`
}

type CreateApplicantRequest struct {
	Name         string             `json:"name"`
	Birth        string             `json:"birth"`
	Address      string             `json:"address"`
	Phone        string             `json:"phone"`
	Passport     string             `json:"passport"`
	School       string             `json:"school"`
	Attestat     string             `json:"attestat"`
	Middle       string             `json:"middle"`
	Specialities []SpecialityChoice `json:"specialities"`
	Money        bool               `json:"money"`
	Employee     int                `json:"employee"`
	Region       string             `json:"region"`
	Contract     *ContractRequest   `json:"contract,omitempty"`
}

type ContractRequest struct {
	CompanyName string `json:"companyName"`
	Address     string `json:"address"`
	Phone       string `json:"phone"`
	Payment     bool   `json:"payment"`
}

type UpdateApplicantRequest struct {
	ID           int                `json:"id"`
	Name         string             `json:"name"`
	Birth        string             `json:"birth"`
	Address      string             `json:"address"`
	Phone        string             `json:"phone"`
	Passport     string             `json:"passport"`
	School       string             `json:"school"`
	Attestat     string             `json:"attestat"`
	Middle       string             `json:"middle"`
	Specialities []SpecialityChoice `json:"specialities"`
	Money        bool               `json:"money"`
	Employee     int                `json:"employee"`
	Region       string             `json:"region"`
	Contract     *ContractRequest   `json:"contract,omitempty"`
}

func (a *App) CreateApplicant(req CreateApplicantRequest) (*ent.Applicant, error) {
	birth, err := time.Parse("2006-01-02", req.Birth)
	if err != nil {
		return nil, fmt.Errorf("invalid birth date: %w", err)
	}

	registrar, err := a.client.Registrar.Get(a.ctx, req.Employee)
	if err != nil {
		return nil, fmt.Errorf("employee not found: %w", err)
	}

	middleFloat, err := strconv.ParseFloat(req.Middle, 64)
	if err != nil {
		middleFloat = 4.0
	}
	build := a.client.Applicant.Create().
		SetName(req.Name).
		SetBirth(birth).
		SetDate(time.Now()).
		SetAddress(req.Address).
		SetPhone(req.Phone).
		SetPassport(req.Passport).
		SetSchool(req.School).
		SetAttestat(req.Attestat).
		SetMiddle(middleFloat).
		SetMoney(req.Money).
		SetRegistrarID(registrar.ID)

	if req.Region != "" {
		region, err := a.client.Region.Query().Where(region.RegionNameEQ(req.Region)).First(a.ctx)
		if err != nil {
			return nil, fmt.Errorf("region not found: %w", err)
		}
		build.SetRegionID(region.ID)
	}

	applicant, err := build.Save(a.ctx)
	if err != nil {
		return nil, err
	}

	// Add speciality choices
	for _, choice := range req.Specialities {
		if choice.Speciality != "" {
			spec, err := a.client.Speciality.Query().Where(speciality.NameEQ(choice.Speciality)).Only(a.ctx)
			if err != nil {
				return nil, fmt.Errorf("speciality not found: %w", err)
			}
			_, err = a.client.ApplicantChoice.Create().
				SetPersonID(applicant.ID).
				SetSpecID(spec.ID).
				SetPriority(choice.Priority).
				Save(a.ctx)
			if err != nil {
				return nil, err
			}
		}
	}

	// Create contract if provided
	if req.Contract != nil {
		contract, err := a.client.Contract.Create().
			SetContractAbout(req.Contract.CompanyName).
			SetContAddress(req.Contract.Address).
			SetContPhone(req.Contract.Phone).
			SetPayment(req.Contract.Payment).
			SetApplicantID(applicant.ID).
			Save(a.ctx)
		if err != nil {
			return nil, err
		}
		_ = contract
	}

	return applicant, nil
}

func (a *App) UpdateApplicant(req UpdateApplicantRequest) (*ent.Applicant, error) {
	tx, err := a.client.Tx(a.ctx)
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()

	birth, err := time.Parse("2006-01-02", req.Birth)
	if err != nil {
		return nil, fmt.Errorf("invalid birth date: %w", err)
	}

	update := tx.Applicant.UpdateOneID(req.ID).
		SetName(req.Name).
		SetBirth(birth).
		SetAddress(req.Address).
		SetPhone(req.Phone).
		SetPassport(req.Passport).
		SetSchool(req.School).
		SetAttestat(req.Attestat).
		SetMoney(req.Money)

	fmt.Print(req.Middle)

	if req.Middle != "" {
		middleFloat, err := strconv.ParseFloat(req.Middle, 64)
		if err != nil {
			middleFloat = 4.0
		}
		update.SetMiddle(middleFloat)
	}

	if req.Employee != 0 {
		registrar, err := tx.Registrar.Get(a.ctx, req.Employee)
		if err != nil {
			return nil, fmt.Errorf("employee not found: %w", err)
		}
		update.SetRegistrarID(registrar.ID)
	}

	if req.Region != "" {
		regionEntity, err := tx.Region.Query().
			Where(region.RegionNameEQ(req.Region)).
			First(a.ctx)
		if err != nil {
			return nil, fmt.Errorf("region not found: %w", err)
		}
		update.SetRegionID(regionEntity.ID)
	}

	applicant, err := update.Save(a.ctx)
	if err != nil {
		return nil, err
	}

	// ✅ обновление choices
	_, err = tx.ApplicantChoice.Delete().
		Where(applicantchoice.PersonIDEQ(req.ID)).
		Exec(a.ctx)
	if err != nil {
		return nil, err
	}

	for _, choice := range req.Specialities {
		if choice.Speciality == "" {
			continue
		}

		spec, err := tx.Speciality.Query().
			Where(speciality.NameEQ(choice.Speciality)).
			Only(a.ctx)
		if err != nil {
			return nil, fmt.Errorf("speciality not found: %w", err)
		}

		_, err = tx.ApplicantChoice.Create().
			SetPersonID(req.ID).
			SetSpecID(spec.ID).
			SetPriority(choice.Priority).
			Save(a.ctx)
		if err != nil {
			return nil, err
		}
	}

	// ✅ контракт
	if req.Contract != nil {
		existing, err := tx.Contract.Query().
			Where(contract.PersonIDEQ(req.ID)).
			Only(a.ctx)

		if err != nil && !ent.IsNotFound(err) {
			return nil, err
		}

		if existing != nil {
			_, err = existing.Update().
				SetContractAbout(req.Contract.CompanyName).
				SetContAddress(req.Contract.Address).
				SetContPhone(req.Contract.Phone).
				SetPayment(req.Contract.Payment).
				Save(a.ctx)
		} else {
			_, err = tx.Contract.Create().
				SetContractAbout(req.Contract.CompanyName).
				SetContAddress(req.Contract.Address).
				SetContPhone(req.Contract.Phone).
				SetPayment(req.Contract.Payment).
				SetApplicantID(req.ID).
				Save(a.ctx)
		}

		if err != nil {
			return nil, err
		}
	} else {
		// ✅ правильное поле
		_, err = tx.Contract.Delete().
			Where(contract.PersonIDEQ(req.ID)).
			Exec(a.ctx)
		if err != nil {
			return nil, err
		}
	}

	if err := tx.Commit(); err != nil {
		return nil, err
	}

	return applicant, nil
}

func (a *App) SetApplicantTalk(id int, talk bool) (*ent.Applicant, error) {
	applicant, err := a.client.Applicant.UpdateOneID(id).SetTalk(talk).Save(a.ctx)
	if err != nil {
		return nil, err
	}
	return applicant, nil
}

type SetExamRequest struct {
	PersonID  int    `json:"personId"`
	SubjectID int    `json:"subjectId"`
	Score     int    `json:"score"`
	EGENumber string `json:"egeNumber"`
}

func (a *App) SaveExams(personId int, exams []SetExamRequest) error {
	allSubjects, err := a.client.Subject.Query().All(a.ctx)
	if err != nil {
		return err
	}
	subjectMap := make(map[int]*ent.Subject)
	for _, s := range allSubjects {
		subjectMap[s.ID] = s
	}

	tx, err := a.client.Tx(a.ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback()

	_, err = tx.Exam.Delete().
		Where(exam.PersonIDEQ(personId)).
		Exec(a.ctx)
	if err != nil {
		return err
	}

	for _, e := range exams {
		subject, ok := subjectMap[e.SubjectID]
		if !ok {
			return fmt.Errorf("subject not found: id=%d", e.SubjectID)
		}
		_, err = tx.Exam.Create().
			SetPersonID(personId).
			SetSubjectID(subject.ID).
			SetScore(e.Score).
			SetEge(e.EGENumber).
			Save(a.ctx)
		if err != nil {
			return err
		}
	}

	return tx.Commit()
}

type CreateEnrollmentRequest struct {
	PersonID       int    `json:"personId"`
	Speciality     string `json:"speciality"`
	EnrollmentType int    `json:"enrollmentType"`
}

type EnrolledApplicant struct {
	PersonID   int    `json:"personId"`
	Name       string `json:"name"`
	Speciality string `json:"speciality"`
	Type       int    `json:"type"`
}

type EnrollmentsResponse struct {
	Enrollments []EnrolledApplicant `json:"enrollments"`
}

func (a *App) CreateEnrollment(req CreateEnrollmentRequest) (*ent.Enrollment, error) {
	log.Printf("CreateEnrollment: personId=%d, speciality=%s, type=%v", req.PersonID, req.Speciality, req.EnrollmentType)

	appl, err := a.client.Applicant.Get(a.ctx, req.PersonID)
	if err != nil {
		return nil, fmt.Errorf("applicant not found: %w", err)
	}

	log.Printf("Получили абитуриента")
	spec, err := a.client.Speciality.Query().
		Where(speciality.NameEQ(req.Speciality)).
		Only(a.ctx)
	if err != nil {
		return nil, fmt.Errorf("speciality not found: %w", err)
	}

	log.Printf("Получили специальность")

	//// ✅ проверка дубля
	//exists, err := a.client.Enrollment.Query().
	//	Where(
	//		enrollment.HasApplicantWith(applicant.IDEQ(appl.ID)),
	//		enrollment.HasSpecialityWith(speciality.IDEQ(spec.ID)),
	//	).
	//	Exist(a.ctx)
	//if err != nil {
	//	return nil, err
	//}
	//if exists {
	//	return nil, fmt.Errorf("enrollment already exists")
	//}
	//log.Printf("Проверили дубли")

	enrollment, err := a.client.Enrollment.Create().
		SetApplicantID(appl.ID).
		SetSpecialityID(spec.ID).
		SetType(req.EnrollmentType).
		Save(a.ctx)
	log.Printf("ошибка - %v", err)
	if err != nil {
		return nil, err
	}

	log.Println("CreateEnrollment: enrollment created")
	return enrollment, nil
}

type SpecialityWithMinScore struct {
	Name     string `json:"name"`
	MinScore int    `json:"minScore"`
}

type ApplicantScoreInfo struct {
	MinScore   int `json:"minScore"`
	TotalScore int `json:"totalScore"`
}

func (a *App) GetSpecialitiesWithMinScore() ([]SpecialityWithMinScore, error) {
	specs, err := a.client.Speciality.Query().All(a.ctx)
	if err != nil {
		return nil, err
	}
	result := make([]SpecialityWithMinScore, len(specs))
	for i, s := range specs {
		result[i] = SpecialityWithMinScore{
			Name:     s.Name,
			MinScore: s.MinScore,
		}
	}
	return result, nil
}

func (a *App) GetApplicantScoreForSpeciality(personId int, specialityName string) (ApplicantScoreInfo, error) {
	applicant, err := a.client.Applicant.Get(a.ctx, personId)
	if err != nil {
		return ApplicantScoreInfo{}, fmt.Errorf("applicant not found: %w", err)
	}

	spec, err := a.client.Speciality.Query().Where(speciality.NameEQ(specialityName)).WithSubjects().Only(a.ctx)
	if err != nil {
		return ApplicantScoreInfo{}, fmt.Errorf("speciality not found: %w", err)
	}

	subjectIDs := make(map[int]struct{})
	for _, subj := range spec.Edges.Subjects {
		subjectIDs[subj.ID] = struct{}{}
	}

	exams, err := a.client.Exam.Query().
		Where(exam.PersonIDEQ(applicant.ID)).
		All(a.ctx)
	if err != nil {
		return ApplicantScoreInfo{}, err
	}

	totalScore := 0
	for _, e := range exams {
		if len(subjectIDs) == 0 {
			totalScore += e.Score
			continue
		}
		if _, ok := subjectIDs[e.SubjectID]; ok {
			totalScore += e.Score
		}
	}

	return ApplicantScoreInfo{
		MinScore:   spec.MinScore,
		TotalScore: totalScore,
	}, nil
}

func (a *App) GetEnrollments() (EnrollmentsResponse, error) {
	enrollments, err := a.client.Enrollment.Query().
		WithApplicant().
		WithSpeciality().
		All(a.ctx)
	if err != nil {
		return EnrollmentsResponse{}, err
	}

	result := make([]EnrolledApplicant, len(enrollments))
	for i, e := range enrollments {
		name := ""
		specName := ""

		if e.Edges.Applicant != nil {
			name = e.Edges.Applicant.Name
		}
		if e.Edges.Speciality != nil {
			specName = e.Edges.Speciality.Name
		}

		result[i] = EnrolledApplicant{
			PersonID:   e.Edges.Applicant.ID,
			Name:       name,
			Speciality: specName,
			Type:       e.Type,
		}
	}

	return EnrollmentsResponse{Enrollments: result}, nil
}
