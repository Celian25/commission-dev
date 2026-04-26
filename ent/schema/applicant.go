package schema

import (
	"entgo.io/ent"
	"entgo.io/ent/dialect/entsql"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
)

type Applicant struct {
	ent.Schema
}

func (Applicant) Fields() []ent.Field {
	return []ent.Field{field.Int("id").StorageKey("person_id"), field.String("name"), field.Time("date"), field.String("picture").Optional(), field.String("address"), field.String("phone"), field.Time("birth"), field.String("school"), field.Bool("money"), field.String("passport").Unique(), field.Time("passport_date").Optional(), field.String("attestat").Unique(), field.Float("middle"), field.Bool("talk").Optional(), field.Int("result").Optional(), field.Int("yes_id").Optional().Unique(), field.Int("type").Optional(), field.Int("region_id").Optional(), field.Int("registrar_id").Optional()}
}
func (Applicant) Edges() []ent.Edge {
	return []ent.Edge{
		edge.From("region", Region.Type).Ref("applicants").Unique().Field("region_id"),
		edge.To("contract", Contract.Type).Unique(),
		edge.To("exams", Exam.Type),
		edge.To("choices", ApplicantChoice.Type),
		edge.To("enrollments", Enrollment.Type),
		edge.From("registrar", Registrar.Type).Ref("applicants").Unique().Field("registrar_id"),
	}
}
func (Applicant) Annotations() []schema.Annotation {
	return []schema.Annotation{entsql.Annotation{Table: "applicant"}}
}
