import { DatabaseType } from '../database-type';

const CHECK_ANALYSIS_SUPPORTED_DIALECTS: ReadonlySet<DatabaseType> = new Set([
    DatabaseType.POSTGRESQL,
    DatabaseType.MYSQL,
    DatabaseType.MARIADB,
    DatabaseType.SQLITE,
    DatabaseType.SQL_SERVER,
    DatabaseType.ORACLE,
]);

export const isCheckAnalysisSupportedDialect = (
    databaseType: DatabaseType
): boolean => CHECK_ANALYSIS_SUPPORTED_DIALECTS.has(databaseType);
