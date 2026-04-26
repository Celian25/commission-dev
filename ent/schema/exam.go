package schema

import (
	"entgo.io/ent"
	"entgo.io/ent/dialect/entsql"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
)

type Exam struct {
	ent.Schema
}

func (Exam) Fields() []ent.Field {
	return []ent.Field{field.Int("id").StorageKey("exam_id").SchemaType(map[string]string{"postgres": "serial"}), field.Int("subject_id").Optional(), field.Int("person_id").Optional(), field.String("ege").Optional(), field.Int("score")}
}
func (Exam) Edges() []ent.Edge {
	return []ent.Edge{edge.From("applicant", Applicant.Type).Ref("exams").Unique().Field("person_id"), edge.From("subject", Subject.Type).Ref("exams").Unique().Field("subject_id")}
}
func (Exam) Annotations() []schema.Annotation {
	return []schema.Annotation{entsql.Annotation{Table: "exam"}}
}
