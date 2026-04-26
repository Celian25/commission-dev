package main

import (
	"comission/ent"
	"context"
	"database/sql"
	"fmt"
	_ "github.com/lib/pq"
	"log"
	"os"
)

// App struct
type App struct {
	ctx    context.Context
	client *ent.Client
	db     *sql.DB
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{}
}

// startup is called at application startup
func (a *App) startup(ctx context.Context) {
	// Perform your setup here
	a.ctx = ctx

	postgresURL, ok := os.LookupEnv("PG_URL")
	if !ok {
		log.Fatalf("environment variable 'PG_URL' is not set")
	}
	db, err := sql.Open("postgres", postgresURL)
	if err != nil {
		log.Fatal(err)
	}

	a.db = db

	client, err := ent.Open("postgres", postgresURL)
	if err != nil {
		log.Fatalf("failed opening connection to sqlite: %v", err)
	}

	a.client = client

	//// Run the auto migration tool.
	if err := a.client.Schema.Create(ctx); err != nil {
		log.Fatalf("failed creating schema resources: %v", err)
	}

}

// domReady is called after front-end resources have been loaded
func (a App) domReady(ctx context.Context) {
	// Add your action here
}

// beforeClose is called when the application is about to quit,
// either by clicking the window close button or calling runtime.Quit.
// Returning true will cause the application to continue, false will continue shutdown as normal.
func (a *App) beforeClose(ctx context.Context) (prevent bool) {
	return false
}

// shutdown is called at application termination
func (a *App) shutdown(ctx context.Context) {
	// Perform your teardown here
	a.client.Close()
	a.db.Close()
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}
