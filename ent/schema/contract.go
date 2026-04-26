package schema

import (
	"entgo.io/ent"
	"entgo.io/ent/dialect/entsql"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
)

type Contract struct {
	ent.Schema
}

func (Contract) Fields() []ent.Field {
	return []ent.Field{field.Int("id").StorageKey("contract_id"), field.Int("person_id").Optional().Unique(), field.String("contract_about"), field.String("cont_address"), field.String("cont_phone"), field.Bool("payment")}
}
func (Contract) Edges() []ent.Edge {
	return []ent.Edge{edge.From("applicant", Applicant.Type).Ref("contract").Unique().Field("person_id")}
}
func (Contract) Annotations() []schema.Annotation {
	return []schema.Annotation{entsql.Annotation{Table: "contract"}}
}
