/**
 * @module components/sql-playground/sql-project
 */

import { TpProject, type TpProjectInit } from '../playground/project.js';

/** Distinguishes SQL source from a SQLite database file. */
export type TpSqlDatabaseType = 'sql' | 'sqlite';

/** Identifies a project database and its file or persisted storage location. */
export interface TpSqlDatabase {
  /** Project-local identifier for the database. */
  id: string;
  /** Display name for database selection. */
  name: string;
  /** Format of the database's source file. */
  type: TpSqlDatabaseType;
  /** Project path of the database file. */
  path: string;
  /** Optional browser storage key for persisted database contents. */
  storageKey?: string;
  /** Whether this database is selected in a multi-database project. */
  active?: boolean;
}

/** Initialization data for a SQL project with optional setup and databases. */
export interface TpSqlProjectInit extends TpProjectInit {
  /** Optional path to the project's initialization SQL script. */
  setup?: string;
  /** Single database descriptor used as a fallback selection. */
  database?: TpSqlDatabase;
  /** Database descriptors available in the project. */
  databases?: TpSqlDatabase[];
}

/** Playground project with SQL setup and database selection. */
export class TpSqlProject extends TpProject {
  /** Optional path to the project's initialization SQL script. */
  public setup?: string;

  /** Single database descriptor used as a fallback selection. */
  public database?: TpSqlDatabase;

  /** Database descriptors available in the project. */
  public databases?: TpSqlDatabase[];

  /** Initializes project files, optional setup and database descriptors. */
  public constructor(init: TpSqlProjectInit = {}) {
    super(init);
    this.setup = init.setup;
    this.database = init.database;
    this.databases = init.databases;
  }

  /** Returns the selected database, falling back to the single database descriptor. */
  public getActiveDatabase(): TpSqlDatabase | undefined {
    return (
      this.databases?.find((database) => database.active === true) ??
      this.database
    );
  }

  /** Copies the SQL project with its files and database configuration. */
  public override clone(): TpSqlProject {
    return new TpSqlProject({
      name: this.name,
      entry: this.entry,
      test: this.test,
      setup: this.setup,
      database:
        this.database !== undefined ? { ...this.database } : undefined,
      databases: this.databases?.map((database) => ({ ...database })),
      files: this.files.map((file) => ({ ...file })),
    });
  }

  /** Returns the project data used for JSON serialization. */
  public override toJSON(): TpSqlProjectInit {
    return {
      name: this.name,
      entry: this.entry,
      test: this.test,
      setup: this.setup,
      database:
        this.database !== undefined ? { ...this.database } : undefined,
      databases: this.databases?.map((database) => ({ ...database })),
      files: this.files.map((file) => ({ ...file })),
    };
  }
}