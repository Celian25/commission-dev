package schema

import (
	"entgo.io/ent"
	"entgo.io/ent/dialect/entsql"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
	"entgo.io/ent/schema/index"
)

type ApplicantChoice struct {
	ent.Schema
}

func (ApplicantChoice) Fields() []ent.Field {
	return []ent.Field{
		field.Int("person_id"),
		field.Int("spec_id"),
		field.Int("priority").
			Positive().
			Range(1, 3), // соответствует CHECK (1..3)
	}
}

func (ApplicantChoice) Edges() []ent.Edge {
	return []ent.Edge{
		edge.From("person", Applicant.Type).
			Ref("choices").
			Field("person_id").
			Required().
			Unique(),

		edge.From("speciality", Speciality.Type).
			Ref("choices").
			Field("spec_id").
			Required().
			Unique(),
	}
}

func (ApplicantChoice) Indexes() []ent.Index {
	return []ent.Index{
		// одна специальность на человека
		index.Fields("person_id", "spec_id").
			Unique(),

		// один приоритет на человека
		index.Fields("person_id", "priority").
			Unique(),
	}
}

func (ApplicantChoice) Annotations() []schema.Annotation {
	return []schema.Annotation{
		entsql.Annotation{
			Table: "applicant_choice",
		},
	}
}
