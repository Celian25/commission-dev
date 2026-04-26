package schema

import (
	"entgo.io/ent"
	"entgo.io/ent/dialect/entsql"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
)

type Enrollment struct {
	ent.Schema
}

func (Enrollment) Fields() []ent.Field {
	return []ent.Field{
		field.Int("type").Range(0, 1),
		field.Int("applicant_id"),
		field.Int("speciality_id"),
	}
}

func (Enrollment) Edges() []ent.Edge {
	return []ent.Edge{
		edge.From("applicant", Applicant.Type).
			Ref("enrollments").
			Field("applicant_id").
			Required().
			Unique(),

		edge.From("speciality", Speciality.Type).
			Ref("enrollments").
			Field("speciality_id").
			Required().
			Unique(),
	}
}
func (Enrollment) Annotations() []schema.Annotation {
	return []schema.Annotation{entsql.Annotation{Table: "enrollments"}}
}
