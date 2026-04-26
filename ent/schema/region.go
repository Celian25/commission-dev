package schema

import (
	"entgo.io/ent"
	"entgo.io/ent/dialect/entsql"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
)

type Region struct {
	ent.Schema
}

func (Region) Fields() []ent.Field {
	return []ent.Field{field.Int("id").StorageKey("region_id").SchemaType(map[string]string{"postgres": "serial"}), field.String("region_name"), field.String("country")}
}
func (Region) Edges() []ent.Edge {
	return []ent.Edge{edge.To("applicants", Applicant.Type)}
}
func (Region) Annotations() []schema.Annotation {
	return []schema.Annotation{entsql.Annotation{Table: "region"}}
}
