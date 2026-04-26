package schema

import (
	"entgo.io/ent"
	"entgo.io/ent/dialect/entsql"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
)

type Registrar struct {
	ent.Schema
}

func (Registrar) Fields() []ent.Field {
	return []ent.Field{field.Int("id").StorageKey("registrar_id").SchemaType(map[string]string{"postgres": "serial"}), field.String("name"), field.String("surname"), field.Bool("is_lead").Default(false)}
}
func (Registrar) Edges() []ent.Edge {
	return []ent.Edge{edge.To("applicants", Applicant.Type)}
}
func (Registrar) Annotations() []schema.Annotation {
	return []schema.Annotation{entsql.Annotation{Table: "registrar"}}
}
