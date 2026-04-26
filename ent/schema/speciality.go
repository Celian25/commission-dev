package schema

import (
	"entgo.io/ent"
	"entgo.io/ent/dialect/entsql"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
)

type Speciality struct {
	ent.Schema
}

func (Speciality) Fields() []ent.Field {
	return []ent.Field{field.Int("id").StorageKey("spec_id"), field.String("faculty"), field.Int("budget_score"), field.Int("min_score"), field.String("name")}
}
func (Speciality) Edges() []ent.Edge {
	return []ent.Edge{edge.To("subjects", Subject.Type), edge.To("choices", ApplicantChoice.Type), edge.To("enrollments", Enrollment.Type)}
}
func (Speciality) Annotations() []schema.Annotation {
	return []schema.Annotation{entsql.Annotation{Table: "speciality"}}
}
