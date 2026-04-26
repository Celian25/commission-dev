package schema

import (
	"entgo.io/ent"
	"entgo.io/ent/dialect/entsql"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
)

type Subject struct {
	ent.Schema
}

func (Subject) Fields() []ent.Field {
	return []ent.Field{field.Int("id").StorageKey("subject_id"), field.String("subject_type"), field.String("name")}
}
func (Subject) Edges() []ent.Edge {
	return []ent.Edge{edge.To("exams", Exam.Type), edge.From("specialities", Speciality.Type).Ref("subjects")}
}
func (Subject) Annotations() []schema.Annotation {
	return []schema.Annotation{entsql.Annotation{Table: "subject"}}
}
