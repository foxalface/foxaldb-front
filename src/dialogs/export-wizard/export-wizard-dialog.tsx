import React, {
    useCallback,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/dialog/dialog';
import { Button } from '@/components/button/button';
import type { BaseDialogProps } from '../common/base-dialog-props';
import { wizardDialogContentClassName } from '../common/wizard-dialog-size';
import { useTranslation } from 'react-i18next';
import { useDialog } from '@/hooks/use-dialog';
import { useChartDB } from '@/hooks/use-chartdb';
import { useAuth } from '@/hooks/use-auth';
import { useOnlineDiagramId } from '@/hooks/use-diagram-location';
import { useExportImage } from '@/hooks/use-export-image';
import {
    DEFAULT_LARAVEL_VERSION,
    exportLaravelMigrations,
    type LaravelVersion,
} from '@/lib/api/diagram-laravel-export';
import { downloadBlob } from '@/lib/download-blob';
import { buildLaravelExportFilename } from '@/lib/laravel-export/build-laravel-export-filename';
import {
    resolveLaravelExportErrorCode,
    type LaravelExportErrorCode,
} from '@/lib/laravel-export/resolve-laravel-export-error-code';
import {
    exportFilterBlockMessageKey,
    type ExportFilterSelection,
} from './export-filter-selection';
import { useExportFilterSession } from './use-export-filter-session';
import { useExportCheckAnalysis } from './use-export-check-analysis';
import { exportWizardStepToCheckAnalysisTarget } from './export-check-analysis-session';
import { exportTargetUsesCheckAnalysis } from '@/lib/domain/check-analysis/target-eligibility';
import { ExportCheckOmissionWarning } from './export-check-omission-warning';
import { ExportWizardStructuralFilter } from './export-wizard-structural-filter';
import { useSettledExportCheckOmissions } from './use-settled-export-check-omissions';
import { ExportWizardStep } from './export-wizard-step';
import type { ExportTargetId } from './export-target-id';
import { ExportTargetPickerStep } from './export-target-picker-step';
import type { ExportAvailabilityContext } from './export-target-availability';
import { ExportSqlTargetStep } from './sql/export-sql-target-step';
import { ExportSqlUnsupportedStep } from './sql/export-sql-unsupported-step';
import { ExportSqlPreviewStep } from './sql/export-sql-preview-step';
import { ExportWizardExportButton } from './export-wizard-export-button';
import type { ExportWizardFooterAction } from './export-wizard-footer-action';
import { buildSqlExportFilename } from '@/lib/data/sql-export/build-sql-export-filename';
import { buildDbmlExportFilename } from '@/lib/dbml/dbml-export/build-dbml-export-filename';
import { buildDiagramJsonExportFilename } from '@/lib/build-diagram-json-export-filename';
import { buildJsonExportOutput } from '@/lib/export-import-utils';
import { PRISMA_EXPORT_FILENAME } from '@/lib/export/prisma-export-constants';
import { ExportDbmlPreviewStep } from './dbml/export-dbml-preview-step';
import { ExportJsonDownloadStep } from './json/export-json-download-step';
import { ExportVisualOptionsStep } from './visual/export-visual-options-step';
import { VisualExportPreviewPanel } from './visual/visual-export-preview-panel';
import type { VisualExportStageHandle } from './visual/visual-export-stage';
import { VisualExportSvgInfoTooltip } from './visual/visual-export-svg-info-tooltip';
import { resolveExportFilterExpression } from '@/lib/visual-export/resolve-export-filter-expression';
import type { VisualExportEditorViewportSnapshot } from '@/lib/visual-export/visual-export-viewport-snapshot';
import { ExportLaravelOptionsStep } from './laravel/export-laravel-options-step';
import { ExportPrismaPreviewStep } from './prisma/export-prisma-preview-step';
import { ExportEfCoreOptionsStep } from './ef-core/export-ef-core-options-step';
import { EfCoreExportInfoTooltip } from './ef-core/ef-core-export-info-tooltip';
import { ExportWizardInfoTooltip } from './export-wizard-info-tooltip';
import type { EfCoreWizardRequestError } from './ef-core/export-ef-core-options-step';
import { ExportRailsResultStep } from './rails/export-rails-result-step';
import type { RailsWizardRequestError } from './rails/export-rails-result-step';
import { ExportDjangoResultStep } from './django/export-django-result-step';
import type { DjangoWizardRequestError } from './django/export-django-result-step';
import { ExportDrizzleResultStep } from './drizzle/export-drizzle-result-step';
import type { DrizzleWizardRequestError } from './drizzle/export-drizzle-result-step';
import type { DatabaseType } from '@/lib/domain/database-type';
import { databaseTypeToLabelMap } from '@/lib/databases';
import {
    getDeterministicSqlExportTargets,
    isDeterministicSqlExportSourceSupported,
} from '@/lib/data/sql-export/deterministic-sql-export-capability';
import { exportBaseSQL } from '@/lib/data/sql-export/export-sql-script';
import { useEditorFilters } from '@/context/editor-filters-context/use-editor-filters';
import { listDiagramSchemaOptions } from '@/lib/domain/editor-filter-eligibility';
import {
    filterNormalizationScopeFromDiagram,
    hasActiveFilter,
    normalizeFilterExpression,
} from '@/lib/domain/filter-expression';
import { generateDBMLFromDiagram } from '@/lib/dbml/dbml-export/dbml-export';
import {
    DEFAULT_DBML_REF_FORMAT,
    getDbmlForRefFormat,
    type DbmlRefFormat,
} from '@/lib/dbml/dbml-ref-format';
import { cn } from '@/lib/utils';
import type {
    VisualExportExtent,
    VisualExportFormat,
} from '@/lib/visual-export/visual-export-options';
import {
    DEFAULT_VISUAL_EXPORT_EXTENT,
    DEFAULT_VISUAL_EXPORT_SCALE,
    VisualExportError,
    getDefaultIncludePattern,
} from '@/lib/visual-export/visual-export-options';
import { ApiError } from '@/lib/api/client';
import { exportPrismaSchema } from '@/lib/api/prisma-export';
import { exportEfCoreProject } from '@/lib/api/ef-core-export';
import { exportRailsProject } from '@/lib/api/rails-export';
import { exportDjangoProject } from '@/lib/api/django-export';
import { exportDrizzleProject } from '@/lib/api/drizzle-export';
import type { EfCoreExportSuccessResponse } from '@/lib/api/ef-core-export-types';
import type { RailsExportSuccess } from '@/lib/api/rails-export-types';
import type { DjangoExportSuccess } from '@/lib/api/django-export-types';
import type { DrizzleExportSuccess } from '@/lib/api/drizzle-export-types';
import { DEFAULT_EF_CORE_DB_CONTEXT_NAME } from '@/lib/export/ef-core-export-constants';
import { DJANGO_EXPORT_VERSION } from '@/lib/export/django-export-constants';
import {
    DRIZZLE_EXPORT_KIT_VERSION,
    DRIZZLE_EXPORT_ORM_VERSION,
} from '@/lib/export/drizzle-export-constants';
import { isEfCoreExportSupported } from '@/lib/export/ef-core-export-capability';
import { isDjangoExportSupported } from '@/lib/export/django-export-capability';
import { isDrizzleExportSupported } from '@/lib/export/drizzle-export-capability';
import { isRailsExportSupported } from '@/lib/export/rails-export-capability';
import { suggestEfCoreNamespace } from '@/lib/export/suggest-ef-core-namespace';
import type {
    PrismaExportError,
    PrismaExportNote,
    PrismaExportVersion,
} from '@/lib/api/prisma-export-types';

export interface ExportWizardDialogProps extends BaseDialogProps {}

const STRUCTURAL_EXPORT_FILTER_STEPS = new Set<ExportWizardStep>([
    ExportWizardStep.SQL_PREVIEW,
    ExportWizardStep.DBML_PREVIEW,
    ExportWizardStep.LARAVEL_OPTIONS,
    ExportWizardStep.PRISMA_PREVIEW,
    ExportWizardStep.EF_CORE_OPTIONS,
    ExportWizardStep.RAILS_RESULT,
    ExportWizardStep.DJANGO_RESULT,
    ExportWizardStep.DRIZZLE_RESULT,
]);

const STRUCTURAL_EXPORT_CODE_FILTER_STEPS = new Set<ExportWizardStep>([
    ExportWizardStep.SQL_PREVIEW,
    ExportWizardStep.DBML_PREVIEW,
    ExportWizardStep.PRISMA_PREVIEW,
    ExportWizardStep.JSON_DOWNLOAD,
]);

const frameworkExportSatisfiedForGenerationKey = (
    success: unknown | null,
    error: unknown | null,
    fetchedGenerationKey: string | null,
    generationKey: string
): boolean =>
    (success !== null || error !== null) &&
    fetchedGenerationKey === generationKey;

export const ExportWizardDialog: React.FC<ExportWizardDialogProps> = ({
    dialog,
}) => {
    const { t } = useTranslation();
    const { databaseType, currentDiagram } = useChartDB();
    const { isAuthenticated, user } = useAuth();
    const onlineDiagramId = useOnlineDiagramId();
    const { getEditorViewportSnapshot } = useExportImage();
    const { closeExportWizardDialog } = useDialog();

    const [step, setStep] = useState<ExportWizardStep>(
        ExportWizardStep.TARGET_PICKER
    );
    const [sqlTargetDatabaseType, setSqlTargetDatabaseType] =
        useState<DatabaseType | null>(null);
    const [sqlScript, setSqlScript] = useState<string | undefined>(undefined);
    const [sqlHasError, setSqlHasError] = useState(false);
    const [isSqlGenerating, setIsSqlGenerating] = useState(false);
    const [dbmlStandard, setDbmlStandard] = useState<string | undefined>(
        undefined
    );
    const [dbmlInline, setDbmlInline] = useState<string | undefined>(undefined);
    const [dbmlRefFormat, setDbmlRefFormat] = useState<DbmlRefFormat>(
        DEFAULT_DBML_REF_FORMAT
    );
    const [dbmlHasError, setDbmlHasError] = useState(false);
    const [isDbmlGenerating, setIsDbmlGenerating] = useState(false);
    const [visualFormat, setVisualFormat] = useState<VisualExportFormat | null>(
        null
    );
    const [visualExtent, setVisualExtent] = useState<VisualExportExtent>(
        DEFAULT_VISUAL_EXPORT_EXTENT
    );
    const [visualScale, setVisualScale] = useState(DEFAULT_VISUAL_EXPORT_SCALE);
    const [visualIncludePatternBG, setVisualIncludePatternBG] = useState(true);
    const [visualTransparent, setVisualTransparent] = useState(false);
    const [isVisualExporting, setIsVisualExporting] = useState(false);
    const [visualErrorCode, setVisualErrorCode] = useState<string | null>(null);
    const [visualShowViews, setVisualShowViews] = useState(true);
    const [visualShowAreas, setVisualShowAreas] = useState(true);
    const [visualShowNotes, setVisualShowNotes] = useState(true);
    const [visualViewportSnapshot, setVisualViewportSnapshot] =
        useState<VisualExportEditorViewportSnapshot | null>(null);
    const [visualStageReady, setVisualStageReady] = useState(false);
    const visualStageRef = useRef<VisualExportStageHandle | null>(null);
    const [laravelVersion, setLaravelVersion] = useState<LaravelVersion>(
        DEFAULT_LARAVEL_VERSION
    );
    const [laravelIncludeIndexes, setLaravelIncludeIndexes] = useState(true);
    const [laravelIncludeForeignKeys, setLaravelIncludeForeignKeys] =
        useState(true);
    const [isLaravelExporting, setIsLaravelExporting] = useState(false);
    const [laravelErrorCode, setLaravelErrorCode] =
        useState<LaravelExportErrorCode | null>(null);
    const [prismaVersion, setPrismaVersion] =
        useState<PrismaExportVersion>('7');
    const [prismaSchema, setPrismaSchema] = useState<string | undefined>(
        undefined
    );
    const [prismaNotes, setPrismaNotes] = useState<PrismaExportNote[]>([]);
    const [prismaGenerationError, setPrismaGenerationError] =
        useState<PrismaExportError | null>(null);
    const [prismaHasUnexpectedError, setPrismaHasUnexpectedError] =
        useState(false);
    const [isPrismaGenerating, setIsPrismaGenerating] = useState(false);
    const prismaExportRequestIdRef = useRef(0);
    const [efCoreNamespace, setEfCoreNamespace] = useState('');
    const [efCoreDbContextName, setEfCoreDbContextName] = useState(
        DEFAULT_EF_CORE_DB_CONTEXT_NAME
    );
    const [efCoreSuccess, setEfCoreSuccess] =
        useState<EfCoreExportSuccessResponse | null>(null);
    const [efCoreError, setEfCoreError] =
        useState<EfCoreWizardRequestError | null>(null);
    const [isEfCoreExporting, setIsEfCoreExporting] = useState(false);
    const efCoreExportRequestIdRef = useRef(0);
    const efCoreLastAutoExportGenerationKeyRef = useRef<string | null>(null);
    const efCoreNamespaceRef = useRef(efCoreNamespace);
    const efCoreDbContextNameRef = useRef(efCoreDbContextName);
    efCoreNamespaceRef.current = efCoreNamespace;
    efCoreDbContextNameRef.current = efCoreDbContextName;
    const [railsSuccess, setRailsSuccess] = useState<RailsExportSuccess | null>(
        null
    );
    const [railsError, setRailsError] =
        useState<RailsWizardRequestError | null>(null);
    const [isRailsExporting, setIsRailsExporting] = useState(false);
    const railsExportRequestIdRef = useRef(0);
    const railsFetchedGenerationKeyRef = useRef<string | null>(null);
    const railsActiveGenerationKeyRef = useRef<string | null>(null);
    const [djangoSuccess, setDjangoSuccess] =
        useState<DjangoExportSuccess | null>(null);
    const [djangoError, setDjangoError] =
        useState<DjangoWizardRequestError | null>(null);
    const [isDjangoExporting, setIsDjangoExporting] = useState(false);
    const djangoExportRequestIdRef = useRef(0);
    const djangoFetchedGenerationKeyRef = useRef<string | null>(null);
    const [drizzleSuccess, setDrizzleSuccess] =
        useState<DrizzleExportSuccess | null>(null);
    const [drizzleError, setDrizzleError] =
        useState<DrizzleWizardRequestError | null>(null);
    const [isDrizzleExporting, setIsDrizzleExporting] = useState(false);
    const drizzleExportRequestIdRef = useRef(0);
    const drizzleFetchedGenerationKeyRef = useRef<string | null>(null);
    const {
        expression: editorFilterExpression,
        preserveReferences: editorPreservesReferences,
        showViews: editorShowViews,
    } = useEditorFilters();
    const checkAnalysisTarget = exportWizardStepToCheckAnalysisTarget(step);
    const [checkAnalysisInput, setCheckAnalysisInput] = useState<{
        readonly projectionInput: ReturnType<
            typeof useExportCheckAnalysis
        >['projectionInput'];
        readonly generationToken: string;
    }>({
        projectionInput: undefined,
        generationToken: 'idle',
    });
    const filterSession = useExportFilterSession({
        diagram: currentDiagram,
        editorExpression: editorFilterExpression,
        editorPreservesReferences,
        savedFilters: currentDiagram.savedFilters ?? [],
        wizardOpen: dialog.open === true,
        markStructuralOutputsStale: true,
        checkAnalysis: checkAnalysisInput.projectionInput,
        checkAnalysisGenerationToken:
            checkAnalysisTarget !== null &&
            exportTargetUsesCheckAnalysis(checkAnalysisTarget)
                ? checkAnalysisInput.generationToken
                : 'idle',
    });
    const checkAnalysis = useExportCheckAnalysis({
        wizardOpen: dialog.open === true,
        diagram: currentDiagram,
        onlineDiagramId,
        isAuthenticated,
        userId: user?.id ?? null,
        target: checkAnalysisTarget,
        filterActive: filterSession.projectionResult.filterActive,
        exportBlocked: filterSession.projectionResult.exportBlocked,
        inclusion: filterSession.projectionResult.inclusion,
    });
    const visualFilterSession = useExportFilterSession({
        diagram: currentDiagram,
        editorExpression: editorFilterExpression,
        editorPreservesReferences,
        savedFilters: currentDiagram.savedFilters ?? [],
        wizardOpen: dialog.open === true,
        markStructuralOutputsStale: false,
    });
    const {
        resetSession: resetFilterSession,
        markOutputsFresh: markFilterOutputsFresh,
        applyCommittedSelection: applyFilterCommittedSelection,
        committed: exportFilterCommitted,
        projectionResult: exportFilterProjection,
        structuralFilterEpoch: exportStructuralFilterEpoch,
        exportsStale: exportOutputsStale,
    } = filterSession;

    useEffect(() => {
        setCheckAnalysisInput((current) => {
            if (current.generationToken === checkAnalysis.generationToken) {
                return current;
            }

            return {
                projectionInput: checkAnalysis.projectionInput,
                generationToken: checkAnalysis.generationToken,
            };
        });
    }, [checkAnalysis.generationToken, checkAnalysis.projectionInput]);
    const checkAnalysisBlocksOutputs =
        checkAnalysisTarget !== null &&
        exportTargetUsesCheckAnalysis(checkAnalysisTarget) &&
        (checkAnalysis.pending ||
            checkAnalysisInput.generationToken !==
                checkAnalysis.generationToken);
    const settledExportCheckOmissions = useSettledExportCheckOmissions({
        target:
            checkAnalysisTarget !== null &&
            exportTargetUsesCheckAnalysis(checkAnalysisTarget)
                ? checkAnalysisTarget
                : null,
        sourceDiagram: currentDiagram,
        projectionResult: exportFilterProjection,
        checkAnalysis,
        checkAnalysisGenerationToken: checkAnalysisInput.generationToken,
    });
    const checkOmissionPresentationKey = `${exportFilterProjection.generationKey}|${checkAnalysis.generationToken}`;
    const checkOmissionWarningElement = useMemo(() => {
        if (settledExportCheckOmissions === null) {
            return null;
        }

        const showOnStep =
            step === ExportWizardStep.SQL_PREVIEW ||
            step === ExportWizardStep.DBML_PREVIEW ||
            step === ExportWizardStep.JSON_DOWNLOAD ||
            step === ExportWizardStep.RAILS_RESULT;

        if (!showOnStep) {
            return null;
        }

        return (
            <ExportCheckOmissionWarning
                presentation={settledExportCheckOmissions.presentation}
                fallbackCause={checkAnalysis.fallbackCause}
                presentationKey={checkOmissionPresentationKey}
            />
        );
    }, [
        checkAnalysis.fallbackCause,
        checkOmissionPresentationKey,
        settledExportCheckOmissions,
        step,
    ]);
    const {
        resetSession: resetVisualFilterSession,
        applyCommittedSelection: applyVisualFilterCommittedSelection,
        committed: visualFilterCommitted,
    } = visualFilterSession;
    const wasDialogOpenRef = useRef(false);
    const [filterPopoverOpen, setFilterPopoverOpen] = useState(false);
    const [sqlSyncedGenerationKey, setSqlSyncedGenerationKey] = useState<
        string | null
    >(null);
    const [dbmlSyncedGenerationKey, setDbmlSyncedGenerationKey] = useState<
        string | null
    >(null);
    const [prismaSyncedGenerationKey, setPrismaSyncedGenerationKey] = useState<
        string | null
    >(null);
    const [jsonContent, setJsonContent] = useState<string | undefined>(
        undefined
    );
    const [jsonSyncedGenerationKey, setJsonSyncedGenerationKey] = useState<
        string | null
    >(null);
    const [registeredFooterAction, setRegisteredFooterAction] =
        useState<ExportWizardFooterAction | null>(null);

    const resetSqlBranchState = useCallback(() => {
        setSqlTargetDatabaseType(null);
        setSqlScript(undefined);
        setSqlHasError(false);
        setIsSqlGenerating(false);
    }, []);

    const resetDbmlBranchState = useCallback(() => {
        setDbmlStandard(undefined);
        setDbmlInline(undefined);
        setDbmlRefFormat(DEFAULT_DBML_REF_FORMAT);
        setDbmlHasError(false);
        setIsDbmlGenerating(false);
    }, []);

    const activeDbmlContent = useMemo(
        () =>
            dbmlStandard === undefined || dbmlInline === undefined
                ? undefined
                : getDbmlForRefFormat(dbmlRefFormat, dbmlInline, dbmlStandard),
        [dbmlInline, dbmlRefFormat, dbmlStandard]
    );

    const resetVisualBranchState = useCallback(() => {
        setVisualFormat(null);
        setVisualExtent(DEFAULT_VISUAL_EXPORT_EXTENT);
        setVisualScale(DEFAULT_VISUAL_EXPORT_SCALE);
        setVisualIncludePatternBG(true);
        setVisualTransparent(false);
        setIsVisualExporting(false);
        setVisualErrorCode(null);
        setVisualShowViews(true);
        setVisualShowAreas(true);
        setVisualShowNotes(true);
        setVisualViewportSnapshot(null);
        setVisualStageReady(false);
        resetVisualFilterSession();
    }, [resetVisualFilterSession]);

    const resetLaravelBranchState = useCallback(() => {
        setLaravelVersion(DEFAULT_LARAVEL_VERSION);
        setLaravelIncludeIndexes(true);
        setLaravelIncludeForeignKeys(true);
        setIsLaravelExporting(false);
        setLaravelErrorCode(null);
    }, []);

    const resetPrismaBranchState = useCallback(() => {
        prismaExportRequestIdRef.current += 1;
        setPrismaVersion('7');
        setPrismaSchema(undefined);
        setPrismaNotes([]);
        setPrismaGenerationError(null);
        setPrismaHasUnexpectedError(false);
        setIsPrismaGenerating(false);
    }, []);

    const resetEfCoreBranchState = useCallback(() => {
        efCoreExportRequestIdRef.current += 1;
        efCoreLastAutoExportGenerationKeyRef.current = null;
        setEfCoreNamespace(suggestEfCoreNamespace(currentDiagram?.name ?? ''));
        setEfCoreDbContextName(DEFAULT_EF_CORE_DB_CONTEXT_NAME);
        setEfCoreSuccess(null);
        setEfCoreError(null);
        setIsEfCoreExporting(false);
    }, [currentDiagram?.name]);

    const resetRailsBranchState = useCallback(() => {
        railsExportRequestIdRef.current += 1;
        railsFetchedGenerationKeyRef.current = null;
        railsActiveGenerationKeyRef.current = null;
        setRailsSuccess(null);
        setRailsError(null);
        setIsRailsExporting(false);
    }, []);

    const resetDjangoBranchState = useCallback(() => {
        djangoExportRequestIdRef.current += 1;
        djangoFetchedGenerationKeyRef.current = null;
        setDjangoSuccess(null);
        setDjangoError(null);
        setIsDjangoExporting(false);
    }, []);

    const resetDrizzleBranchState = useCallback(() => {
        drizzleExportRequestIdRef.current += 1;
        drizzleFetchedGenerationKeyRef.current = null;
        setDrizzleSuccess(null);
        setDrizzleError(null);
        setIsDrizzleExporting(false);
    }, []);

    const applyVisualFormatDefaults = useCallback(
        (format: VisualExportFormat) => {
            setVisualFormat(format);
            setVisualExtent(DEFAULT_VISUAL_EXPORT_EXTENT);
            setVisualScale(DEFAULT_VISUAL_EXPORT_SCALE);
            setVisualIncludePatternBG(getDefaultIncludePattern(format));
            setVisualTransparent(false);
            setIsVisualExporting(false);
            setVisualErrorCode(null);
        },
        []
    );

    const resetWizardState = useCallback(() => {
        setStep(ExportWizardStep.TARGET_PICKER);
        resetSqlBranchState();
        resetDbmlBranchState();
        resetVisualBranchState();
        resetLaravelBranchState();
        resetPrismaBranchState();
        resetEfCoreBranchState();
        resetRailsBranchState();
        resetDjangoBranchState();
        resetDrizzleBranchState();
        resetFilterSession();
        setCheckAnalysisInput({
            projectionInput: undefined,
            generationToken: 'idle',
        });
        setSqlSyncedGenerationKey(null);
        setDbmlSyncedGenerationKey(null);
        setPrismaSyncedGenerationKey(null);
        setJsonContent(undefined);
        setJsonSyncedGenerationKey(null);
    }, [
        resetFilterSession,
        resetDbmlBranchState,
        resetDjangoBranchState,
        resetDrizzleBranchState,
        resetEfCoreBranchState,
        resetLaravelBranchState,
        resetPrismaBranchState,
        resetRailsBranchState,
        resetSqlBranchState,
        resetVisualBranchState,
    ]);

    useEffect(() => {
        const isOpen = dialog.open === true;

        if (isOpen && !wasDialogOpenRef.current) {
            resetWizardState();
        }

        wasDialogOpenRef.current = isOpen;
    }, [dialog.open, resetWizardState]);

    const structuralExportDiagram =
        exportFilterProjection.structuralExportDiagram;
    const exportFilterBlocked = exportFilterProjection.exportBlocked;
    const exportGenerationKeyRef = useRef(exportFilterProjection.generationKey);
    exportGenerationKeyRef.current = exportFilterProjection.generationKey;

    const invalidateRemoteStructuralOutputs = useCallback(() => {
        prismaExportRequestIdRef.current += 1;
        setPrismaGenerationError(null);
        setPrismaHasUnexpectedError(false);
        efCoreExportRequestIdRef.current += 1;
        efCoreLastAutoExportGenerationKeyRef.current = null;
        setEfCoreSuccess(null);
        setEfCoreError(null);
        setIsEfCoreExporting(false);
        if (
            railsActiveGenerationKeyRef.current !==
            exportGenerationKeyRef.current
        ) {
            railsExportRequestIdRef.current += 1;
            railsFetchedGenerationKeyRef.current = null;
            railsActiveGenerationKeyRef.current = null;
            setRailsSuccess(null);
            setRailsError(null);
            setIsRailsExporting(false);
        }
        djangoExportRequestIdRef.current += 1;
        djangoFetchedGenerationKeyRef.current = null;
        setDjangoSuccess(null);
        setDjangoError(null);
        setIsDjangoExporting(false);
        drizzleExportRequestIdRef.current += 1;
        drizzleFetchedGenerationKeyRef.current = null;
        setDrizzleSuccess(null);
        setDrizzleError(null);
        setIsDrizzleExporting(false);
    }, []);

    const applyExportFilterSelection = useCallback(
        (selection: ExportFilterSelection) => {
            applyFilterCommittedSelection(selection);
            setDbmlHasError(false);
            setSqlHasError(false);
        },
        [applyFilterCommittedSelection]
    );

    const applyVisualExportFilterSelection = useCallback(
        (selection: ExportFilterSelection) => {
            applyVisualFilterCommittedSelection(selection);
        },
        [applyVisualFilterCommittedSelection]
    );

    const beginVisualBranch = useCallback(
        (format: VisualExportFormat) => {
            resetSqlBranchState();
            resetDbmlBranchState();
            resetLaravelBranchState();
            resetPrismaBranchState();
            resetEfCoreBranchState();
            resetRailsBranchState();
            resetDjangoBranchState();
            resetDrizzleBranchState();
            resetVisualFilterSession();
            applyVisualFormatDefaults(format);
            applyVisualFilterCommittedSelection(
                hasActiveFilter(editorFilterExpression)
                    ? { kind: 'current' }
                    : { kind: 'all' }
            );
            setVisualShowViews(editorShowViews);
            setVisualShowAreas(true);
            setVisualShowNotes(true);
            setVisualViewportSnapshot(getEditorViewportSnapshot());
            setStep(ExportWizardStep.VISUAL_OPTIONS);
        },
        [
            applyVisualFilterCommittedSelection,
            applyVisualFormatDefaults,
            editorFilterExpression,
            editorShowViews,
            getEditorViewportSnapshot,
            resetDbmlBranchState,
            resetDjangoBranchState,
            resetDrizzleBranchState,
            resetEfCoreBranchState,
            resetLaravelBranchState,
            resetPrismaBranchState,
            resetRailsBranchState,
            resetSqlBranchState,
            resetVisualFilterSession,
        ]
    );

    useEffect(() => {
        if (exportStructuralFilterEpoch === 0) {
            return;
        }

        invalidateRemoteStructuralOutputs();
    }, [exportStructuralFilterEpoch, invalidateRemoteStructuralOutputs]);

    const filterNormalizationScope = useMemo(
        () => filterNormalizationScopeFromDiagram(currentDiagram),
        [currentDiagram]
    );

    useEffect(() => {
        if (exportFilterCommitted.kind !== 'custom') {
            return;
        }

        const normalized = normalizeFilterExpression(
            exportFilterCommitted.expression,
            filterNormalizationScope
        );

        if (normalized === exportFilterCommitted.expression) {
            return;
        }

        applyFilterCommittedSelection({
            kind: 'custom',
            expression: normalized,
        });
    }, [
        applyFilterCommittedSelection,
        exportFilterCommitted,
        filterNormalizationScope,
    ]);

    const availabilityContext = useMemo<ExportAvailabilityContext>(
        () => ({
            isAuthenticated,
            onlineDiagramId,
            databaseType,
        }),
        [databaseType, isAuthenticated, onlineDiagramId]
    );

    const sqlExportTargets = useMemo(
        () => getDeterministicSqlExportTargets(databaseType),
        [databaseType]
    );

    const isSqlSourceSupported =
        isDeterministicSqlExportSourceSupported(databaseType);

    const hasMultipleSqlExportTargets = sqlExportTargets.length > 1;

    const beginSqlBranch = useCallback(() => {
        resetSqlBranchState();
        resetDbmlBranchState();
        resetVisualBranchState();
        resetLaravelBranchState();
        resetPrismaBranchState();
        resetEfCoreBranchState();
        resetRailsBranchState();
        resetDjangoBranchState();
        resetDrizzleBranchState();

        if (!isSqlSourceSupported) {
            setStep(ExportWizardStep.SQL_TARGET);
            return;
        }

        if (sqlExportTargets.length === 1) {
            setSqlTargetDatabaseType(sqlExportTargets[0]);
            setStep(ExportWizardStep.SQL_PREVIEW);
            return;
        }

        setStep(ExportWizardStep.SQL_TARGET);
    }, [
        isSqlSourceSupported,
        resetDbmlBranchState,
        resetDjangoBranchState,
        resetDrizzleBranchState,
        resetEfCoreBranchState,
        resetLaravelBranchState,
        resetPrismaBranchState,
        resetRailsBranchState,
        resetSqlBranchState,
        resetVisualBranchState,
        sqlExportTargets,
    ]);

    const handleSelectTarget = useCallback(
        (targetId: ExportTargetId) => {
            if (targetId === 'sql') {
                beginSqlBranch();
                return;
            }

            if (targetId === 'dbml') {
                resetDbmlBranchState();
                resetSqlBranchState();
                resetVisualBranchState();
                resetLaravelBranchState();
                resetPrismaBranchState();
                resetEfCoreBranchState();
                resetRailsBranchState();
                resetDjangoBranchState();
                resetDrizzleBranchState();
                setStep(ExportWizardStep.DBML_PREVIEW);
                return;
            }

            if (targetId === 'diagram_json') {
                resetSqlBranchState();
                resetDbmlBranchState();
                resetVisualBranchState();
                resetLaravelBranchState();
                resetPrismaBranchState();
                resetEfCoreBranchState();
                resetRailsBranchState();
                resetDjangoBranchState();
                resetDrizzleBranchState();
                setStep(ExportWizardStep.JSON_DOWNLOAD);
                return;
            }

            if (
                targetId === 'png' ||
                targetId === 'jpg' ||
                targetId === 'svg'
            ) {
                beginVisualBranch(targetId);
                return;
            }

            if (targetId === 'laravel') {
                resetSqlBranchState();
                resetDbmlBranchState();
                resetVisualBranchState();
                resetLaravelBranchState();
                resetPrismaBranchState();
                resetEfCoreBranchState();
                resetRailsBranchState();
                resetDjangoBranchState();
                resetDrizzleBranchState();
                setStep(ExportWizardStep.LARAVEL_OPTIONS);
                return;
            }

            if (targetId === 'prisma') {
                resetSqlBranchState();
                resetDbmlBranchState();
                resetVisualBranchState();
                resetLaravelBranchState();
                resetPrismaBranchState();
                resetEfCoreBranchState();
                resetRailsBranchState();
                resetDjangoBranchState();
                resetDrizzleBranchState();
                setStep(ExportWizardStep.PRISMA_PREVIEW);
                return;
            }

            if (targetId === 'ef_core') {
                if (
                    !isAuthenticated ||
                    !isEfCoreExportSupported(databaseType)
                ) {
                    return;
                }

                resetSqlBranchState();
                resetDbmlBranchState();
                resetVisualBranchState();
                resetLaravelBranchState();
                resetPrismaBranchState();
                resetEfCoreBranchState();
                resetRailsBranchState();
                resetDjangoBranchState();
                resetDrizzleBranchState();
                setStep(ExportWizardStep.EF_CORE_OPTIONS);
                return;
            }

            if (targetId === 'rails') {
                if (!isAuthenticated || !isRailsExportSupported(databaseType)) {
                    return;
                }

                resetSqlBranchState();
                resetDbmlBranchState();
                resetVisualBranchState();
                resetLaravelBranchState();
                resetPrismaBranchState();
                resetEfCoreBranchState();
                resetRailsBranchState();
                resetDjangoBranchState();
                resetDrizzleBranchState();
                setStep(ExportWizardStep.RAILS_RESULT);
                return;
            }

            if (targetId === 'django') {
                if (
                    !isAuthenticated ||
                    !isDjangoExportSupported(databaseType)
                ) {
                    return;
                }

                resetSqlBranchState();
                resetDbmlBranchState();
                resetVisualBranchState();
                resetLaravelBranchState();
                resetPrismaBranchState();
                resetEfCoreBranchState();
                resetRailsBranchState();
                resetDjangoBranchState();
                resetDrizzleBranchState();
                setStep(ExportWizardStep.DJANGO_RESULT);
                return;
            }

            if (targetId === 'drizzle') {
                if (
                    !isAuthenticated ||
                    !isDrizzleExportSupported(databaseType)
                ) {
                    return;
                }

                resetSqlBranchState();
                resetDbmlBranchState();
                resetVisualBranchState();
                resetLaravelBranchState();
                resetPrismaBranchState();
                resetEfCoreBranchState();
                resetRailsBranchState();
                resetDjangoBranchState();
                resetDrizzleBranchState();
                setStep(ExportWizardStep.DRIZZLE_RESULT);
            }
        },
        [
            beginVisualBranch,
            beginSqlBranch,
            databaseType,
            isAuthenticated,
            resetDbmlBranchState,
            resetDjangoBranchState,
            resetDrizzleBranchState,
            resetEfCoreBranchState,
            resetLaravelBranchState,
            resetPrismaBranchState,
            resetRailsBranchState,
            resetSqlBranchState,
            resetVisualBranchState,
        ]
    );

    const handlePrismaVersionChange = useCallback(
        (version: PrismaExportVersion) => {
            if (version === prismaVersion) {
                return;
            }

            prismaExportRequestIdRef.current += 1;
            setPrismaVersion(version);
            setPrismaGenerationError(null);
            setPrismaHasUnexpectedError(false);
            setPrismaSyncedGenerationKey(null);
            setIsPrismaGenerating(true);
        },
        [prismaVersion]
    );

    const handleSelectSqlTarget = useCallback(
        (targetDatabaseType: DatabaseType) => {
            setSqlTargetDatabaseType(targetDatabaseType);
            setSqlScript(undefined);
            setSqlHasError(false);
            setStep(ExportWizardStep.SQL_PREVIEW);
        },
        []
    );

    const handleBack = useCallback(() => {
        if (isVisualExporting || isLaravelExporting) {
            return;
        }

        if (step === ExportWizardStep.JSON_DOWNLOAD) {
            setStep(ExportWizardStep.TARGET_PICKER);
            return;
        }

        if (step === ExportWizardStep.VISUAL_OPTIONS) {
            resetVisualBranchState();
            setStep(ExportWizardStep.TARGET_PICKER);
            return;
        }

        if (step === ExportWizardStep.LARAVEL_OPTIONS) {
            resetLaravelBranchState();
            setStep(ExportWizardStep.TARGET_PICKER);
            return;
        }

        if (step === ExportWizardStep.DBML_PREVIEW) {
            resetDbmlBranchState();
            setStep(ExportWizardStep.TARGET_PICKER);
            return;
        }

        if (step === ExportWizardStep.PRISMA_PREVIEW) {
            resetPrismaBranchState();
            setStep(ExportWizardStep.TARGET_PICKER);
            return;
        }

        if (step === ExportWizardStep.EF_CORE_OPTIONS) {
            resetEfCoreBranchState();
            setStep(ExportWizardStep.TARGET_PICKER);
            return;
        }

        if (step === ExportWizardStep.RAILS_RESULT) {
            resetRailsBranchState();
            setStep(ExportWizardStep.TARGET_PICKER);
            return;
        }

        if (step === ExportWizardStep.DJANGO_RESULT) {
            resetDjangoBranchState();
            setStep(ExportWizardStep.TARGET_PICKER);
            return;
        }

        if (step === ExportWizardStep.DRIZZLE_RESULT) {
            resetDrizzleBranchState();
            setStep(ExportWizardStep.TARGET_PICKER);
            return;
        }

        if (step === ExportWizardStep.SQL_PREVIEW) {
            setSqlScript(undefined);
            setSqlHasError(false);
            setIsSqlGenerating(false);

            if (hasMultipleSqlExportTargets) {
                setSqlTargetDatabaseType(null);
                setStep(ExportWizardStep.SQL_TARGET);
                return;
            }

            resetSqlBranchState();
            setStep(ExportWizardStep.TARGET_PICKER);
            return;
        }

        if (step === ExportWizardStep.SQL_TARGET) {
            resetSqlBranchState();
            setStep(ExportWizardStep.TARGET_PICKER);
        }
    }, [
        isLaravelExporting,
        isVisualExporting,
        resetDbmlBranchState,
        resetEfCoreBranchState,
        resetLaravelBranchState,
        resetPrismaBranchState,
        resetRailsBranchState,
        resetDjangoBranchState,
        resetDrizzleBranchState,
        hasMultipleSqlExportTargets,
        resetSqlBranchState,
        resetVisualBranchState,
        step,
    ]);

    const handleSqlDownload = useCallback(() => {
        if (!sqlScript || !sqlTargetDatabaseType || sqlScript.length === 0) {
            return;
        }

        downloadBlob(
            new Blob([sqlScript], { type: 'application/sql' }),
            buildSqlExportFilename(
                currentDiagram.name ?? 'diagram',
                databaseType,
                sqlTargetDatabaseType
            )
        );
    }, [currentDiagram.name, databaseType, sqlScript, sqlTargetDatabaseType]);

    const handleDbmlDownload = useCallback(() => {
        if (!activeDbmlContent || activeDbmlContent.length === 0) {
            return;
        }

        downloadBlob(
            new Blob([activeDbmlContent], { type: 'text/plain' }),
            buildDbmlExportFilename(currentDiagram.name ?? 'diagram')
        );
    }, [activeDbmlContent, currentDiagram.name]);

    const handleJsonDownload = useCallback(() => {
        if (!jsonContent || jsonContent.length === 0) {
            return;
        }

        downloadBlob(
            new Blob([jsonContent], { type: 'application/json' }),
            buildDiagramJsonExportFilename(currentDiagram.name ?? 'diagram')
        );
    }, [currentDiagram.name, jsonContent]);

    const handlePrismaDownload = useCallback(() => {
        if (!prismaSchema || prismaSchema.length === 0) {
            return;
        }

        downloadBlob(
            new Blob([prismaSchema], { type: 'text/plain' }),
            PRISMA_EXPORT_FILENAME
        );
    }, [prismaSchema]);

    const registerFooterAction = useCallback(
        (action: ExportWizardFooterAction | null) => {
            setRegisteredFooterAction(action);
        },
        []
    );

    useLayoutEffect(() => {
        setRegisteredFooterAction(null);
    }, [step]);

    useEffect(() => {
        if (step !== ExportWizardStep.PRISMA_PREVIEW) {
            return;
        }

        if (prismaGenerationError !== null || prismaHasUnexpectedError) {
            return;
        }

        if (exportFilterBlocked || !structuralExportDiagram) {
            setIsPrismaGenerating(false);
            return;
        }

        const generationKey = exportFilterProjection.generationKey;

        if (
            prismaSyncedGenerationKey === generationKey &&
            prismaSchema !== undefined
        ) {
            return;
        }

        const requestId = prismaExportRequestIdRef.current + 1;
        prismaExportRequestIdRef.current = requestId;
        let cancelled = false;

        setIsPrismaGenerating(true);

        void (async () => {
            try {
                const result = await exportPrismaSchema({
                    diagram: structuralExportDiagram,
                    version: prismaVersion,
                });

                if (
                    cancelled ||
                    requestId !== prismaExportRequestIdRef.current ||
                    generationKey !== exportFilterProjection.generationKey
                ) {
                    return;
                }

                if (!result.success) {
                    setPrismaGenerationError(result.error);
                    return;
                }

                setPrismaSchema(result.schema);
                setPrismaNotes(result.notes);
                setPrismaSyncedGenerationKey(generationKey);
                markFilterOutputsFresh();
            } catch (error) {
                if (
                    cancelled ||
                    requestId !== prismaExportRequestIdRef.current ||
                    generationKey !== exportFilterProjection.generationKey
                ) {
                    return;
                }

                if (error instanceof ApiError) {
                    setPrismaHasUnexpectedError(true);
                    return;
                }

                setPrismaHasUnexpectedError(true);
            } finally {
                if (
                    !cancelled &&
                    requestId === prismaExportRequestIdRef.current &&
                    generationKey === exportFilterProjection.generationKey
                ) {
                    setIsPrismaGenerating(false);
                }
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [
        exportFilterBlocked,
        exportFilterProjection.generationKey,
        markFilterOutputsFresh,
        prismaGenerationError,
        prismaHasUnexpectedError,
        prismaSchema,
        prismaSyncedGenerationKey,
        prismaVersion,
        step,
        structuralExportDiagram,
        exportStructuralFilterEpoch,
    ]);

    useEffect(() => {
        if (step !== ExportWizardStep.DBML_PREVIEW) {
            return;
        }

        if (exportFilterBlocked || !structuralExportDiagram) {
            setIsDbmlGenerating(false);
            return;
        }

        const generationKey = exportFilterProjection.generationKey;

        if (
            dbmlSyncedGenerationKey === generationKey &&
            dbmlStandard !== undefined &&
            !dbmlHasError
        ) {
            return;
        }

        let cancelled = false;

        const generateDbml = async () => {
            setIsDbmlGenerating(true);
            setDbmlHasError(false);

            try {
                const result = await generateDBMLFromDiagram(
                    structuralExportDiagram
                );

                if (
                    cancelled ||
                    generationKey !== exportFilterProjection.generationKey
                ) {
                    return;
                }

                if (result.error && !result.standardDbml) {
                    setDbmlHasError(true);
                    return;
                }

                setDbmlStandard(result.standardDbml);
                setDbmlInline(result.inlineDbml);
                setDbmlSyncedGenerationKey(generationKey);
                markFilterOutputsFresh();
            } catch {
                if (
                    !cancelled &&
                    generationKey === exportFilterProjection.generationKey
                ) {
                    setDbmlHasError(true);
                }
            } finally {
                if (
                    !cancelled &&
                    generationKey === exportFilterProjection.generationKey
                ) {
                    setIsDbmlGenerating(false);
                }
            }
        };

        void generateDbml();

        return () => {
            cancelled = true;
        };
    }, [
        dbmlHasError,
        dbmlStandard,
        dbmlSyncedGenerationKey,
        exportFilterBlocked,
        exportFilterProjection.generationKey,
        markFilterOutputsFresh,
        step,
        structuralExportDiagram,
    ]);

    useEffect(() => {
        if (step !== ExportWizardStep.SQL_PREVIEW || !sqlTargetDatabaseType) {
            return;
        }

        if (exportFilterBlocked || !structuralExportDiagram) {
            setIsSqlGenerating(false);
            return;
        }

        const generationKey = exportFilterProjection.generationKey;

        if (
            sqlSyncedGenerationKey === generationKey &&
            sqlScript !== undefined &&
            !sqlHasError
        ) {
            return;
        }

        let cancelled = false;

        const generateSql = async () => {
            setIsSqlGenerating(true);
            setSqlHasError(false);

            try {
                const script = await exportBaseSQL({
                    diagram: structuralExportDiagram,
                    targetDatabaseType: sqlTargetDatabaseType,
                });

                if (
                    cancelled ||
                    generationKey !== exportFilterProjection.generationKey
                ) {
                    return;
                }

                setSqlScript(script);
                setSqlSyncedGenerationKey(generationKey);
                markFilterOutputsFresh();
            } catch {
                if (
                    !cancelled &&
                    generationKey === exportFilterProjection.generationKey
                ) {
                    setSqlHasError(true);
                }
            } finally {
                if (
                    !cancelled &&
                    generationKey === exportFilterProjection.generationKey
                ) {
                    setIsSqlGenerating(false);
                }
            }
        };

        void generateSql();

        return () => {
            cancelled = true;
        };
    }, [
        exportFilterBlocked,
        exportFilterProjection.generationKey,
        markFilterOutputsFresh,
        sqlHasError,
        sqlScript,
        sqlSyncedGenerationKey,
        sqlTargetDatabaseType,
        step,
        structuralExportDiagram,
    ]);

    useEffect(() => {
        if (step !== ExportWizardStep.JSON_DOWNLOAD) {
            return;
        }

        if (exportFilterBlocked || !structuralExportDiagram) {
            setJsonContent(undefined);
            return;
        }

        const generationKey = exportFilterProjection.generationKey;
        const content = buildJsonExportOutput(
            currentDiagram,
            structuralExportDiagram,
            exportFilterProjection.filterActive
        );

        setJsonContent(content);
        setJsonSyncedGenerationKey(generationKey);
        markFilterOutputsFresh();
    }, [
        currentDiagram,
        exportFilterBlocked,
        exportFilterProjection.filterActive,
        exportFilterProjection.generationKey,
        markFilterOutputsFresh,
        step,
        structuralExportDiagram,
    ]);

    const visualExportFilterResult = useMemo(
        () =>
            resolveExportFilterExpression({
                selection: visualFilterCommitted,
                diagram: currentDiagram,
                editorExpression: editorFilterExpression,
                editorPreservesReferences,
                savedFilters: currentDiagram.savedFilters ?? [],
            }),
        [
            currentDiagram,
            editorFilterExpression,
            editorPreservesReferences,
            visualFilterCommitted,
        ]
    );

    const visualExportFilterBlocked = visualExportFilterResult.exportBlocked;

    const handleVisualExport = useCallback(async () => {
        if (
            !visualFormat ||
            isVisualExporting ||
            visualExportFilterBlocked ||
            !visualStageReady
        ) {
            return;
        }

        const stage = visualStageRef.current;

        if (!stage) {
            setVisualErrorCode('canvas_unavailable');
            return;
        }

        setIsVisualExporting(true);
        setVisualErrorCode(null);

        try {
            await stage.captureAndDownload({
                format: visualFormat,
                scale: visualFormat === 'svg' ? 1 : visualScale,
                includePatternBG:
                    visualIncludePatternBG &&
                    !(visualFormat === 'png' && visualTransparent),
                transparent: visualFormat === 'png' ? visualTransparent : false,
                diagramName: currentDiagram.name ?? 'diagram',
            });
        } catch (error) {
            if (error instanceof VisualExportError) {
                setVisualErrorCode(error.code);
            } else {
                setVisualErrorCode('generation_failed');
            }
        } finally {
            setIsVisualExporting(false);
        }
    }, [
        currentDiagram.name,
        isVisualExporting,
        visualExportFilterBlocked,
        visualFormat,
        visualIncludePatternBG,
        visualScale,
        visualStageReady,
        visualTransparent,
    ]);

    const handleLaravelExport = useCallback(async () => {
        if (
            isLaravelExporting ||
            !currentDiagram?.id ||
            !structuralExportDiagram
        ) {
            return;
        }

        setIsLaravelExporting(true);
        setLaravelErrorCode(null);

        try {
            const blob = await exportLaravelMigrations(currentDiagram.id, {
                laravelVersion,
                includeIndexes: laravelIncludeIndexes,
                includeForeignKeys: laravelIncludeForeignKeys,
                content: structuralExportDiagram,
            });

            downloadBlob(
                blob,
                buildLaravelExportFilename(currentDiagram.name ?? 'diagram')
            );
        } catch (error) {
            setLaravelErrorCode(resolveLaravelExportErrorCode(error));
        } finally {
            setIsLaravelExporting(false);
        }
    }, [
        currentDiagram,
        isLaravelExporting,
        laravelIncludeForeignKeys,
        laravelIncludeIndexes,
        laravelVersion,
        structuralExportDiagram,
    ]);

    const handleEfCoreNamespaceChange = useCallback(
        (value: string) => {
            setEfCoreNamespace(value);

            if (efCoreSuccess !== null) {
                efCoreExportRequestIdRef.current += 1;
                setEfCoreSuccess(null);
                setEfCoreError(null);
                setIsEfCoreExporting(false);
            }
        },
        [efCoreSuccess]
    );

    const handleEfCoreDbContextNameChange = useCallback(
        (value: string) => {
            setEfCoreDbContextName(value);

            if (efCoreSuccess !== null) {
                efCoreExportRequestIdRef.current += 1;
                setEfCoreSuccess(null);
                setEfCoreError(null);
                setIsEfCoreExporting(false);
            }
        },
        [efCoreSuccess]
    );

    const handleEfCoreExport = useCallback(async () => {
        if (
            isEfCoreExporting ||
            !isEfCoreExportSupported(databaseType) ||
            !structuralExportDiagram
        ) {
            return;
        }

        const requestId = efCoreExportRequestIdRef.current + 1;
        efCoreExportRequestIdRef.current = requestId;
        setIsEfCoreExporting(true);
        setEfCoreError(null);
        setEfCoreSuccess(null);

        try {
            const result = await exportEfCoreProject({
                diagram: structuralExportDiagram,
                namespace: efCoreNamespace,
                dbContextName: efCoreDbContextName,
            });

            if (requestId !== efCoreExportRequestIdRef.current) {
                return;
            }

            if (!result.success) {
                setEfCoreError({
                    kind: 'semantic',
                    message: result.error.message,
                    code: result.error.code,
                    path: result.error.path,
                });
                return;
            }

            setEfCoreSuccess(result);
            markFilterOutputsFresh();
        } catch (error) {
            if (requestId !== efCoreExportRequestIdRef.current) {
                return;
            }

            if (error instanceof ApiError) {
                if (error.status === 429) {
                    setEfCoreError({ kind: 'rate_limited' });
                    return;
                }

                if (error.status === 401) {
                    setEfCoreError({ kind: 'unauthenticated' });
                    return;
                }

                setEfCoreError({ kind: 'unexpected' });
                return;
            }

            setEfCoreError({ kind: 'unexpected' });
        } finally {
            if (requestId === efCoreExportRequestIdRef.current) {
                setIsEfCoreExporting(false);
            }
        }
    }, [
        databaseType,
        efCoreDbContextName,
        efCoreNamespace,
        isEfCoreExporting,
        markFilterOutputsFresh,
        structuralExportDiagram,
    ]);

    useEffect(() => {
        if (step !== ExportWizardStep.EF_CORE_OPTIONS) {
            return;
        }

        const generationKey = exportFilterProjection.generationKey;

        if (efCoreLastAutoExportGenerationKeyRef.current === generationKey) {
            return;
        }

        if (!isAuthenticated || !isEfCoreExportSupported(databaseType)) {
            return;
        }

        if (exportFilterBlocked || !structuralExportDiagram) {
            if (!exportFilterBlocked) {
                setEfCoreError({ kind: 'unexpected' });
            }

            return;
        }

        efCoreLastAutoExportGenerationKeyRef.current = generationKey;
        const requestId = efCoreExportRequestIdRef.current + 1;
        efCoreExportRequestIdRef.current = requestId;
        let cancelled = false;
        setIsEfCoreExporting(true);
        setEfCoreError(null);
        setEfCoreSuccess(null);

        void (async () => {
            try {
                const result = await exportEfCoreProject({
                    diagram: structuralExportDiagram,
                    namespace: efCoreNamespaceRef.current,
                    dbContextName: efCoreDbContextNameRef.current,
                });

                if (
                    cancelled ||
                    requestId !== efCoreExportRequestIdRef.current
                ) {
                    return;
                }

                if (!result.success) {
                    setEfCoreError({
                        kind: 'semantic',
                        message: result.error.message,
                        code: result.error.code,
                        path: result.error.path,
                    });
                    return;
                }

                setEfCoreSuccess(result);
                markFilterOutputsFresh();
            } catch (error) {
                if (
                    cancelled ||
                    requestId !== efCoreExportRequestIdRef.current
                ) {
                    return;
                }

                if (error instanceof ApiError) {
                    if (error.status === 429) {
                        setEfCoreError({ kind: 'rate_limited' });
                        return;
                    }

                    if (error.status === 401) {
                        setEfCoreError({ kind: 'unauthenticated' });
                        return;
                    }

                    setEfCoreError({ kind: 'unexpected' });
                    return;
                }

                setEfCoreError({ kind: 'unexpected' });
            } finally {
                if (
                    !cancelled &&
                    requestId === efCoreExportRequestIdRef.current
                ) {
                    setIsEfCoreExporting(false);
                }
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [
        databaseType,
        exportFilterBlocked,
        exportFilterProjection.generationKey,
        isAuthenticated,
        markFilterOutputsFresh,
        step,
        structuralExportDiagram,
    ]);

    const handleRailsRetry = useCallback(() => {
        if (isRailsExporting) {
            return;
        }

        railsExportRequestIdRef.current += 1;
        railsFetchedGenerationKeyRef.current = null;
        railsActiveGenerationKeyRef.current = null;
        setRailsSuccess(null);
        setRailsError(null);
    }, [isRailsExporting]);

    useEffect(() => {
        if (step !== ExportWizardStep.RAILS_RESULT) {
            return;
        }

        if (checkAnalysisBlocksOutputs) {
            return;
        }

        const generationKey = exportFilterProjection.generationKey;

        if (
            frameworkExportSatisfiedForGenerationKey(
                railsSuccess,
                railsError,
                railsFetchedGenerationKeyRef.current,
                generationKey
            )
        ) {
            return;
        }

        if (!isAuthenticated || !isRailsExportSupported(databaseType)) {
            return;
        }

        if (exportFilterBlocked || !structuralExportDiagram) {
            if (!exportFilterBlocked) {
                setRailsError({ kind: 'unexpected' });
            }

            return;
        }

        const requestId = railsExportRequestIdRef.current + 1;
        railsExportRequestIdRef.current = requestId;
        railsActiveGenerationKeyRef.current = generationKey;
        let cancelled = false;
        setIsRailsExporting(true);

        void (async () => {
            try {
                const result = await exportRailsProject({
                    diagram: structuralExportDiagram,
                });

                if (
                    cancelled ||
                    requestId !== railsExportRequestIdRef.current
                ) {
                    return;
                }

                if (!result.success) {
                    setRailsError({
                        kind: 'semantic',
                        message: result.error.message,
                        code: result.error.code,
                        path: result.error.path,
                    });
                    railsFetchedGenerationKeyRef.current = generationKey;
                    return;
                }

                setRailsSuccess(result);
                railsFetchedGenerationKeyRef.current = generationKey;
                markFilterOutputsFresh();
            } catch (error) {
                if (
                    cancelled ||
                    requestId !== railsExportRequestIdRef.current
                ) {
                    return;
                }

                if (error instanceof ApiError) {
                    if (error.status === 401) {
                        setRailsError({ kind: 'unauthenticated' });
                        railsFetchedGenerationKeyRef.current = generationKey;
                        return;
                    }

                    if (error.status === 422) {
                        setRailsError({ kind: 'invalid_request' });
                        railsFetchedGenerationKeyRef.current = generationKey;
                        return;
                    }

                    if (error.status === 429) {
                        setRailsError({ kind: 'rate_limited' });
                        railsFetchedGenerationKeyRef.current = generationKey;
                        return;
                    }

                    setRailsError({ kind: 'unexpected' });
                    railsFetchedGenerationKeyRef.current = generationKey;
                    return;
                }

                setRailsError({ kind: 'unexpected' });
                railsFetchedGenerationKeyRef.current = generationKey;
            } finally {
                if (
                    !cancelled &&
                    requestId === railsExportRequestIdRef.current
                ) {
                    setIsRailsExporting(false);
                }
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [
        databaseType,
        exportFilterBlocked,
        exportFilterProjection.generationKey,
        isAuthenticated,
        markFilterOutputsFresh,
        railsError,
        railsSuccess,
        step,
        structuralExportDiagram,
        checkAnalysisBlocksOutputs,
    ]);

    const handleDjangoRetry = useCallback(() => {
        if (isDjangoExporting) {
            return;
        }

        djangoExportRequestIdRef.current += 1;
        djangoFetchedGenerationKeyRef.current = null;
        setDjangoSuccess(null);
        setDjangoError(null);
    }, [isDjangoExporting]);

    useEffect(() => {
        if (step !== ExportWizardStep.DJANGO_RESULT) {
            return;
        }

        const generationKey = exportFilterProjection.generationKey;

        if (
            frameworkExportSatisfiedForGenerationKey(
                djangoSuccess,
                djangoError,
                djangoFetchedGenerationKeyRef.current,
                generationKey
            )
        ) {
            return;
        }

        if (!isAuthenticated || !isDjangoExportSupported(databaseType)) {
            return;
        }

        if (exportFilterBlocked || !structuralExportDiagram) {
            if (!exportFilterBlocked) {
                setDjangoError({ kind: 'unexpected' });
            }

            return;
        }

        const requestId = djangoExportRequestIdRef.current + 1;
        djangoExportRequestIdRef.current = requestId;
        let cancelled = false;
        setIsDjangoExporting(true);

        void (async () => {
            try {
                const result = await exportDjangoProject({
                    diagram: structuralExportDiagram,
                });

                if (
                    cancelled ||
                    requestId !== djangoExportRequestIdRef.current
                ) {
                    return;
                }

                if (!result.success) {
                    setDjangoError({
                        kind: 'semantic',
                        message: result.error.message,
                        code: result.error.code,
                        path: result.error.path,
                    });
                    djangoFetchedGenerationKeyRef.current = generationKey;
                    return;
                }

                setDjangoSuccess(result);
                djangoFetchedGenerationKeyRef.current = generationKey;
                markFilterOutputsFresh();
            } catch (error) {
                if (
                    cancelled ||
                    requestId !== djangoExportRequestIdRef.current
                ) {
                    return;
                }

                if (error instanceof ApiError) {
                    if (error.status === 401) {
                        setDjangoError({ kind: 'unauthenticated' });
                        djangoFetchedGenerationKeyRef.current = generationKey;
                        return;
                    }

                    if (error.status === 422) {
                        setDjangoError({ kind: 'invalid_request' });
                        djangoFetchedGenerationKeyRef.current = generationKey;
                        return;
                    }

                    if (error.status === 429) {
                        setDjangoError({ kind: 'rate_limited' });
                        djangoFetchedGenerationKeyRef.current = generationKey;
                        return;
                    }

                    setDjangoError({ kind: 'unexpected' });
                    djangoFetchedGenerationKeyRef.current = generationKey;
                    return;
                }

                setDjangoError({ kind: 'network' });
                djangoFetchedGenerationKeyRef.current = generationKey;
            } finally {
                if (
                    !cancelled &&
                    requestId === djangoExportRequestIdRef.current
                ) {
                    setIsDjangoExporting(false);
                }
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [
        databaseType,
        djangoError,
        djangoSuccess,
        exportFilterBlocked,
        exportFilterProjection.generationKey,
        isAuthenticated,
        markFilterOutputsFresh,
        step,
        structuralExportDiagram,
    ]);

    const handleDrizzleRetry = useCallback(() => {
        if (isDrizzleExporting) {
            return;
        }

        drizzleExportRequestIdRef.current += 1;
        drizzleFetchedGenerationKeyRef.current = null;
        setDrizzleSuccess(null);
        setDrizzleError(null);
    }, [isDrizzleExporting]);

    useEffect(() => {
        if (step !== ExportWizardStep.DRIZZLE_RESULT) {
            return;
        }

        const generationKey = exportFilterProjection.generationKey;

        if (
            frameworkExportSatisfiedForGenerationKey(
                drizzleSuccess,
                drizzleError,
                drizzleFetchedGenerationKeyRef.current,
                generationKey
            )
        ) {
            return;
        }

        if (!isAuthenticated || !isDrizzleExportSupported(databaseType)) {
            return;
        }

        if (exportFilterBlocked || !structuralExportDiagram) {
            if (!exportFilterBlocked) {
                setDrizzleError({ kind: 'unexpected' });
            }

            return;
        }

        const requestId = drizzleExportRequestIdRef.current + 1;
        drizzleExportRequestIdRef.current = requestId;
        let cancelled = false;
        setIsDrizzleExporting(true);

        void (async () => {
            try {
                const result = await exportDrizzleProject({
                    diagram: structuralExportDiagram,
                });

                if (
                    cancelled ||
                    requestId !== drizzleExportRequestIdRef.current
                ) {
                    return;
                }

                if (!result.success) {
                    setDrizzleError({
                        kind: 'semantic',
                        message: result.error.message,
                        code: result.error.code,
                        path: result.error.path,
                    });
                    drizzleFetchedGenerationKeyRef.current = generationKey;
                    return;
                }

                setDrizzleSuccess(result);
                drizzleFetchedGenerationKeyRef.current = generationKey;
                markFilterOutputsFresh();
            } catch (error) {
                if (
                    cancelled ||
                    requestId !== drizzleExportRequestIdRef.current
                ) {
                    return;
                }

                if (error instanceof ApiError) {
                    if (error.status === 401) {
                        setDrizzleError({ kind: 'unauthenticated' });
                        drizzleFetchedGenerationKeyRef.current = generationKey;
                        return;
                    }

                    if (error.status === 422) {
                        setDrizzleError({ kind: 'invalid_request' });
                        drizzleFetchedGenerationKeyRef.current = generationKey;
                        return;
                    }

                    if (error.status === 429) {
                        setDrizzleError({ kind: 'rate_limited' });
                        drizzleFetchedGenerationKeyRef.current = generationKey;
                        return;
                    }

                    setDrizzleError({ kind: 'unexpected' });
                    drizzleFetchedGenerationKeyRef.current = generationKey;
                    return;
                }

                setDrizzleError({ kind: 'network' });
                drizzleFetchedGenerationKeyRef.current = generationKey;
            } finally {
                if (
                    !cancelled &&
                    requestId === drizzleExportRequestIdRef.current
                ) {
                    setIsDrizzleExporting(false);
                }
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [
        databaseType,
        drizzleError,
        drizzleSuccess,
        exportFilterBlocked,
        exportFilterProjection.generationKey,
        isAuthenticated,
        markFilterOutputsFresh,
        step,
        structuralExportDiagram,
    ]);

    const handleOpenChange = useCallback(
        (open: boolean) => {
            if (!open) {
                efCoreExportRequestIdRef.current += 1;
                railsExportRequestIdRef.current += 1;
                djangoExportRequestIdRef.current += 1;
                drizzleExportRequestIdRef.current += 1;
                closeExportWizardDialog();
            }
        },
        [closeExportWizardDialog]
    );

    const showBackButton =
        step === ExportWizardStep.SQL_TARGET ||
        step === ExportWizardStep.SQL_PREVIEW ||
        step === ExportWizardStep.DBML_PREVIEW ||
        step === ExportWizardStep.JSON_DOWNLOAD ||
        step === ExportWizardStep.VISUAL_OPTIONS ||
        step === ExportWizardStep.LARAVEL_OPTIONS ||
        step === ExportWizardStep.PRISMA_PREVIEW ||
        step === ExportWizardStep.EF_CORE_OPTIONS ||
        step === ExportWizardStep.RAILS_RESULT ||
        step === ExportWizardStep.DJANGO_RESULT ||
        step === ExportWizardStep.DRIZZLE_RESULT;

    const dialogTitle = useMemo(() => {
        switch (step) {
            case ExportWizardStep.SQL_TARGET:
                return isSqlSourceSupported
                    ? t('export_wizard.sql.target_step.title')
                    : t('export_wizard.sql.unsupported_source.title', {
                          database: databaseTypeToLabelMap[databaseType],
                      });
            case ExportWizardStep.SQL_PREVIEW:
                return t('export_wizard.targets.sql.title');
            case ExportWizardStep.DBML_PREVIEW:
                return t('export_wizard.targets.dbml.title');
            case ExportWizardStep.JSON_DOWNLOAD:
                return t('export_wizard.targets.diagram_json.title');
            case ExportWizardStep.VISUAL_OPTIONS:
                return visualFormat
                    ? t(`export_wizard.targets.${visualFormat}.title`)
                    : t('export_wizard.title');
            case ExportWizardStep.LARAVEL_OPTIONS:
                return t('export_wizard.targets.laravel.title');
            case ExportWizardStep.PRISMA_PREVIEW:
                return t('export_wizard.targets.prisma.title');
            case ExportWizardStep.EF_CORE_OPTIONS:
                return t('export_wizard.targets.ef_core.title');
            case ExportWizardStep.RAILS_RESULT:
                return t('export_wizard.targets.rails.title');
            case ExportWizardStep.DJANGO_RESULT:
                return t('export_wizard.targets.django.title');
            case ExportWizardStep.DRIZZLE_RESULT:
                return t('export_wizard.targets.drizzle.title');
            default:
                return t('export_wizard.title');
        }
    }, [databaseType, isSqlSourceSupported, step, t, visualFormat]);

    const dialogDescription = useMemo(() => {
        switch (step) {
            case ExportWizardStep.SQL_TARGET:
                return isSqlSourceSupported
                    ? t('export_wizard.sql.target_step.description', {
                          database: databaseTypeToLabelMap[databaseType],
                      })
                    : t('export_wizard.sql.unsupported_source.description');
            case ExportWizardStep.SQL_PREVIEW:
                return undefined;
            case ExportWizardStep.DBML_PREVIEW:
                return undefined;
            case ExportWizardStep.JSON_DOWNLOAD:
                return undefined;
            case ExportWizardStep.VISUAL_OPTIONS:
                return visualFormat
                    ? t('export_wizard.visual.options_step.description', {
                          format: t(
                              `export_wizard.targets.${visualFormat}.title`
                          ),
                      })
                    : undefined;
            case ExportWizardStep.LARAVEL_OPTIONS:
                return t('export_wizard.laravel.options_step.description');
            case ExportWizardStep.PRISMA_PREVIEW:
                return undefined;
            case ExportWizardStep.EF_CORE_OPTIONS:
                return t('export_wizard.ef_core.options_step.description', {
                    provider: databaseTypeToLabelMap[databaseType],
                });
            case ExportWizardStep.RAILS_RESULT:
                return t('export_wizard.rails.result_step.description', {
                    provider: databaseTypeToLabelMap[databaseType],
                });
            case ExportWizardStep.DJANGO_RESULT:
                return t('export_wizard.django.result_step.description', {
                    provider: databaseTypeToLabelMap[databaseType],
                    version: DJANGO_EXPORT_VERSION,
                });
            case ExportWizardStep.DRIZZLE_RESULT:
                return t('export_wizard.drizzle.result_step.description', {
                    provider: databaseTypeToLabelMap[databaseType],
                    orm: DRIZZLE_EXPORT_ORM_VERSION,
                    kit: DRIZZLE_EXPORT_KIT_VERSION,
                });
            default:
                return t('export_wizard.description');
        }
    }, [databaseType, isSqlSourceSupported, step, t, visualFormat]);

    const exportFilterOutputsReady =
        !exportFilterBlocked && !exportOutputsStale;

    const sqlOutputsCurrent =
        exportFilterOutputsReady &&
        !checkAnalysisBlocksOutputs &&
        sqlSyncedGenerationKey === exportFilterProjection.generationKey;

    const dbmlOutputsCurrent =
        exportFilterOutputsReady &&
        !checkAnalysisBlocksOutputs &&
        dbmlSyncedGenerationKey === exportFilterProjection.generationKey;

    const prismaOutputsCurrent =
        exportFilterOutputsReady &&
        prismaSyncedGenerationKey === exportFilterProjection.generationKey;

    const jsonOutputsCurrent =
        exportFilterOutputsReady &&
        !checkAnalysisBlocksOutputs &&
        jsonSyncedGenerationKey === exportFilterProjection.generationKey;

    const staticFooterAction = useMemo((): ExportWizardFooterAction | null => {
        switch (step) {
            case ExportWizardStep.SQL_PREVIEW:
                return sqlScript !== undefined &&
                    sqlScript.length > 0 &&
                    !isSqlGenerating &&
                    !sqlHasError &&
                    sqlOutputsCurrent
                    ? {
                          type: 'export',
                          onClick: handleSqlDownload,
                          testId: 'export-sql-download',
                      }
                    : null;
            case ExportWizardStep.DBML_PREVIEW:
                return activeDbmlContent !== undefined &&
                    activeDbmlContent.length > 0 &&
                    !isDbmlGenerating &&
                    !dbmlHasError &&
                    dbmlOutputsCurrent
                    ? {
                          type: 'export',
                          onClick: handleDbmlDownload,
                          testId: 'export-dbml-download',
                      }
                    : null;
            case ExportWizardStep.JSON_DOWNLOAD:
                return jsonContent !== undefined &&
                    jsonContent.length > 0 &&
                    jsonOutputsCurrent
                    ? {
                          type: 'export',
                          onClick: handleJsonDownload,
                          testId: 'export-json-download',
                      }
                    : null;
            case ExportWizardStep.VISUAL_OPTIONS:
                return {
                    type: 'export',
                    onClick: () => {
                        void handleVisualExport();
                    },
                    disabled:
                        isVisualExporting ||
                        visualExportFilterBlocked ||
                        !visualStageReady,
                    testId: 'export-visual-submit',
                };
            case ExportWizardStep.LARAVEL_OPTIONS:
                return {
                    type: 'export',
                    onClick: () => {
                        void handleLaravelExport();
                    },
                    disabled: isLaravelExporting || exportFilterBlocked,
                    testId: 'export-laravel-submit',
                };
            case ExportWizardStep.PRISMA_PREVIEW:
                return prismaSchema !== undefined &&
                    prismaSchema.length > 0 &&
                    !isPrismaGenerating &&
                    prismaGenerationError === null &&
                    !prismaHasUnexpectedError &&
                    prismaOutputsCurrent
                    ? {
                          type: 'export',
                          onClick: handlePrismaDownload,
                          testId: 'export-prisma-download',
                      }
                    : null;
            case ExportWizardStep.EF_CORE_OPTIONS:
                if (efCoreSuccess) {
                    return null;
                }

                return {
                    type: 'export',
                    onClick: () => {
                        void handleEfCoreExport();
                    },
                    disabled: isEfCoreExporting || exportFilterBlocked,
                    testId: 'export-ef-core-submit',
                };
            default:
                return null;
        }
    }, [
        activeDbmlContent,
        dbmlHasError,
        handleDbmlDownload,
        efCoreSuccess,
        handleEfCoreExport,
        handleJsonDownload,
        handleLaravelExport,
        handlePrismaDownload,
        handleSqlDownload,
        handleVisualExport,
        jsonContent,
        jsonOutputsCurrent,
        isDbmlGenerating,
        isEfCoreExporting,
        isLaravelExporting,
        isPrismaGenerating,
        isSqlGenerating,
        isVisualExporting,
        visualExportFilterBlocked,
        visualStageReady,
        prismaGenerationError,
        prismaHasUnexpectedError,
        prismaSchema,
        dbmlOutputsCurrent,
        exportFilterBlocked,
        prismaOutputsCurrent,
        sqlHasError,
        sqlOutputsCurrent,
        sqlScript,
        step,
    ]);

    const primaryFooterAction = registeredFooterAction ?? staticFooterAction;

    const checkOmissionFooterStep =
        step === ExportWizardStep.SQL_PREVIEW ||
        step === ExportWizardStep.DBML_PREVIEW ||
        step === ExportWizardStep.JSON_DOWNLOAD ||
        step === ExportWizardStep.RAILS_RESULT;

    const isVisualExportStep =
        step === ExportWizardStep.VISUAL_OPTIONS && visualFormat !== null;

    const isWideDialog =
        step === ExportWizardStep.SQL_PREVIEW ||
        step === ExportWizardStep.DBML_PREVIEW ||
        step === ExportWizardStep.JSON_DOWNLOAD ||
        step === ExportWizardStep.PRISMA_PREVIEW ||
        step === ExportWizardStep.EF_CORE_OPTIONS ||
        step === ExportWizardStep.RAILS_RESULT ||
        step === ExportWizardStep.DJANGO_RESULT ||
        step === ExportWizardStep.DRIZZLE_RESULT;

    const showVisualHeaderFilter = isVisualExportStep;

    const isSqlPreview = step === ExportWizardStep.SQL_PREVIEW;
    const isDbmlPreview = step === ExportWizardStep.DBML_PREVIEW;
    const isJsonDownload = step === ExportWizardStep.JSON_DOWNLOAD;
    const isPrismaPreview = step === ExportWizardStep.PRISMA_PREVIEW;
    const isPreviewStep =
        isSqlPreview || isDbmlPreview || isJsonDownload || isPrismaPreview;
    const showStructuralHeaderFilter =
        STRUCTURAL_EXPORT_FILTER_STEPS.has(step) &&
        !STRUCTURAL_EXPORT_CODE_FILTER_STEPS.has(step);
    const showStructuralCodeFilter =
        STRUCTURAL_EXPORT_CODE_FILTER_STEPS.has(step);

    const structuralFilterSessionBundle = filterSession;

    const structuralFilterSharedProps = useMemo(
        () => ({
            session: structuralFilterSessionBundle,
            editorExpression: editorFilterExpression,
            tags: currentDiagram.tags ?? [],
            areas: currentDiagram.areas ?? [],
            schemas: listDiagramSchemaOptions(
                currentDiagram.tables,
                currentDiagram.databaseType
            ),
            savedFilters: currentDiagram.savedFilters ?? [],
            scope: filterNormalizationScope,
            onApplySelection: applyExportFilterSelection,
        }),
        [
            applyExportFilterSelection,
            currentDiagram.areas,
            currentDiagram.databaseType,
            currentDiagram.savedFilters,
            currentDiagram.tables,
            currentDiagram.tags,
            editorFilterExpression,
            filterNormalizationScope,
            structuralFilterSessionBundle,
        ]
    );

    const visualFilterSharedProps = useMemo(
        () => ({
            session: visualFilterSession,
            editorExpression: editorFilterExpression,
            tags: currentDiagram.tags ?? [],
            areas: currentDiagram.areas ?? [],
            schemas: listDiagramSchemaOptions(
                currentDiagram.tables,
                currentDiagram.databaseType
            ),
            savedFilters: currentDiagram.savedFilters ?? [],
            scope: filterNormalizationScope,
            onApplySelection: applyVisualExportFilterSelection,
        }),
        [
            applyVisualExportFilterSelection,
            currentDiagram.areas,
            currentDiagram.databaseType,
            currentDiagram.savedFilters,
            currentDiagram.tables,
            currentDiagram.tags,
            editorFilterExpression,
            filterNormalizationScope,
            visualFilterSession,
        ]
    );

    const exportFilterBlockMessage = useMemo(() => {
        const reason = exportFilterProjection.blockReason;

        if (!reason) {
            return null;
        }

        return t(exportFilterBlockMessageKey(reason));
    }, [exportFilterProjection.blockReason, t]);

    const visualExportFilterBlockMessage = useMemo(() => {
        const reason = visualExportFilterResult.blockReason;

        if (!reason) {
            return null;
        }

        return t(exportFilterBlockMessageKey(reason));
    }, [t, visualExportFilterResult.blockReason]);

    const generatedFileCopyDisabled =
        exportFilterBlocked || exportOutputsStale || checkAnalysisBlocksOutputs;

    const codeStructuralFilter = showStructuralCodeFilter ? (
        <ExportWizardStructuralFilter
            {...structuralFilterSharedProps}
            variant="code_preview"
            onPopoverOpenChange={setFilterPopoverOpen}
        />
    ) : null;

    const sqlPreviewStale =
        exportOutputsStale ||
        exportFilterBlocked ||
        checkAnalysisBlocksOutputs ||
        sqlSyncedGenerationKey !== exportFilterProjection.generationKey;

    const dbmlPreviewStale =
        exportOutputsStale ||
        exportFilterBlocked ||
        checkAnalysisBlocksOutputs ||
        dbmlSyncedGenerationKey !== exportFilterProjection.generationKey;

    const prismaPreviewStale =
        exportOutputsStale ||
        exportFilterBlocked ||
        prismaSyncedGenerationKey !== exportFilterProjection.generationKey;

    const jsonPreviewStale =
        exportOutputsStale ||
        exportFilterBlocked ||
        checkAnalysisBlocksOutputs ||
        jsonSyncedGenerationKey !== exportFilterProjection.generationKey;

    return (
        <Dialog {...dialog} onOpenChange={handleOpenChange}>
            <DialogContent
                className={wizardDialogContentClassName(
                    isWideDialog,
                    isVisualExportStep
                )}
                {...(dialogDescription
                    ? {}
                    : { 'aria-describedby': undefined })}
                showClose
                headerActions={
                    showStructuralHeaderFilter ? (
                        <ExportWizardStructuralFilter
                            {...structuralFilterSharedProps}
                            variant="dialog_header"
                        />
                    ) : showVisualHeaderFilter ? (
                        <ExportWizardStructuralFilter
                            {...visualFilterSharedProps}
                            variant="dialog_header"
                        />
                    ) : undefined
                }
                onOpenAutoFocus={
                    step === ExportWizardStep.TARGET_PICKER
                        ? (event) => event.preventDefault()
                        : undefined
                }
            >
                <DialogHeader
                    className={cn(
                        'shrink-0',
                        (showStructuralHeaderFilter ||
                            showVisualHeaderFilter) &&
                            'pr-[4.75rem]'
                    )}
                >
                    <DialogTitle className="flex min-w-0 items-center gap-1.5">
                        {dialogTitle}
                        {step === ExportWizardStep.VISUAL_OPTIONS &&
                        visualFormat === 'svg' ? (
                            <VisualExportSvgInfoTooltip />
                        ) : null}
                        {step === ExportWizardStep.EF_CORE_OPTIONS ? (
                            <EfCoreExportInfoTooltip />
                        ) : null}
                        {step === ExportWizardStep.RAILS_RESULT ? (
                            <ExportWizardInfoTooltip
                                ariaLabel={t(
                                    'export_wizard.rails.result_step.export_info_aria'
                                )}
                                content={t(
                                    'export_wizard.rails.result_step.export_info'
                                )}
                                testId="rails-export-info"
                            />
                        ) : null}
                        {step === ExportWizardStep.DJANGO_RESULT ? (
                            <ExportWizardInfoTooltip
                                ariaLabel={t(
                                    'export_wizard.django.result_step.export_info_aria'
                                )}
                                content={t(
                                    'export_wizard.django.result_step.export_info'
                                )}
                                testId="django-export-info"
                            />
                        ) : null}
                        {step === ExportWizardStep.DRIZZLE_RESULT ? (
                            <ExportWizardInfoTooltip
                                ariaLabel={t(
                                    'export_wizard.drizzle.result_step.export_info_aria'
                                )}
                                content={t(
                                    'export_wizard.drizzle.result_step.export_info'
                                )}
                                testId="drizzle-export-info"
                            />
                        ) : null}
                    </DialogTitle>
                    {dialogDescription ? (
                        <DialogDescription
                            className={cn(
                                step === ExportWizardStep.VISUAL_OPTIONS &&
                                    'sr-only'
                            )}
                        >
                            {dialogDescription}
                        </DialogDescription>
                    ) : null}
                </DialogHeader>

                <div
                    className={cn(
                        'min-h-0 min-w-0 flex-1',
                        isPreviewStep || isVisualExportStep
                            ? 'relative flex min-h-0 flex-col overflow-hidden'
                            : 'overflow-y-auto p-1'
                    )}
                    data-testid="export-wizard-scroll-body"
                >
                    {step === ExportWizardStep.TARGET_PICKER ? (
                        <ExportTargetPickerStep
                            availabilityContext={availabilityContext}
                            databaseType={databaseType}
                            onSelectTarget={handleSelectTarget}
                        />
                    ) : null}

                    {step === ExportWizardStep.SQL_TARGET ? (
                        isSqlSourceSupported ? (
                            <ExportSqlTargetStep
                                sourceDatabaseType={databaseType}
                                targets={sqlExportTargets}
                                onSelectTarget={handleSelectSqlTarget}
                            />
                        ) : (
                            <ExportSqlUnsupportedStep />
                        )
                    ) : null}

                    {step === ExportWizardStep.SQL_PREVIEW &&
                    sqlTargetDatabaseType ? (
                        <ExportSqlPreviewStep
                            targetDatabaseType={sqlTargetDatabaseType}
                            script={sqlScript}
                            isLoading={isSqlGenerating}
                            isInitialLoad={sqlScript === undefined}
                            isContentStale={sqlPreviewStale}
                            hasError={sqlHasError}
                            filterPopoverOpen={filterPopoverOpen}
                            blockedMessage={
                                exportFilterBlocked
                                    ? exportFilterBlockMessage
                                    : null
                            }
                            filterAction={codeStructuralFilter}
                        />
                    ) : null}

                    {step === ExportWizardStep.DBML_PREVIEW ? (
                        <ExportDbmlPreviewStep
                            dbml={activeDbmlContent}
                            refFormat={dbmlRefFormat}
                            onRefFormatChange={setDbmlRefFormat}
                            isLoading={isDbmlGenerating}
                            isInitialLoad={dbmlStandard === undefined}
                            isContentStale={dbmlPreviewStale}
                            hasError={dbmlHasError}
                            filterPopoverOpen={filterPopoverOpen}
                            blockedMessage={
                                exportFilterBlocked
                                    ? exportFilterBlockMessage
                                    : null
                            }
                            filterAction={codeStructuralFilter}
                        />
                    ) : null}

                    {step === ExportWizardStep.JSON_DOWNLOAD ? (
                        <ExportJsonDownloadStep
                            json={jsonContent}
                            isContentStale={jsonPreviewStale}
                            filterPopoverOpen={filterPopoverOpen}
                            blockedMessage={
                                exportFilterBlocked
                                    ? exportFilterBlockMessage
                                    : null
                            }
                            filterAction={codeStructuralFilter}
                        />
                    ) : null}

                    {step === ExportWizardStep.VISUAL_OPTIONS &&
                    visualFormat ? (
                        <div
                            className="grid min-h-0 min-w-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[minmax(0,35%)_minmax(0,65%)]"
                            data-testid="export-visual-options-layout"
                        >
                            <div className="min-h-0 min-w-0 overflow-y-auto py-1">
                                <ExportVisualOptionsStep
                                    format={visualFormat}
                                    extent={visualExtent}
                                    scale={visualScale}
                                    includePatternBG={visualIncludePatternBG}
                                    transparent={visualTransparent}
                                    showViews={visualShowViews}
                                    showAreas={visualShowAreas}
                                    showNotes={visualShowNotes}
                                    isExporting={isVisualExporting}
                                    errorCode={visualErrorCode}
                                    onExtentChange={setVisualExtent}
                                    onScaleChange={setVisualScale}
                                    onIncludePatternBGChange={
                                        setVisualIncludePatternBG
                                    }
                                    onTransparentChange={setVisualTransparent}
                                    onShowViewsChange={setVisualShowViews}
                                    onShowAreasChange={setVisualShowAreas}
                                    onShowNotesChange={setVisualShowNotes}
                                />
                            </div>
                            <VisualExportPreviewPanel
                                diagram={currentDiagram}
                                filterExpression={
                                    visualExportFilterResult.expression
                                }
                                rejectMissingReferences={
                                    visualExportFilterResult.rejectMissingReferences
                                }
                                showViews={visualShowViews}
                                showAreas={visualShowAreas}
                                showNotes={visualShowNotes}
                                extent={visualExtent}
                                viewportSnapshot={visualViewportSnapshot}
                                format={visualFormat}
                                scale={visualScale}
                                includePatternBG={
                                    visualIncludePatternBG &&
                                    !(
                                        visualFormat === 'png' &&
                                        visualTransparent
                                    )
                                }
                                transparentPreview={visualTransparent}
                                transparent={
                                    visualFormat === 'png' && visualTransparent
                                }
                                exportBlocked={visualExportFilterBlocked}
                                blockedMessage={
                                    visualExportFilterBlocked
                                        ? visualExportFilterBlockMessage
                                        : null
                                }
                                stageRef={visualStageRef}
                                onReadyChange={setVisualStageReady}
                            />
                        </div>
                    ) : null}

                    {step === ExportWizardStep.PRISMA_PREVIEW ? (
                        <ExportPrismaPreviewStep
                            prismaVersion={prismaVersion}
                            schema={prismaSchema}
                            notes={prismaNotes}
                            generationError={prismaGenerationError}
                            isLoading={isPrismaGenerating}
                            isInitialLoad={prismaSchema === undefined}
                            isContentStale={prismaPreviewStale}
                            hasUnexpectedError={prismaHasUnexpectedError}
                            onPrismaVersionChange={handlePrismaVersionChange}
                            filterPopoverOpen={filterPopoverOpen}
                            blockedMessage={
                                exportFilterBlocked
                                    ? exportFilterBlockMessage
                                    : null
                            }
                            filterAction={codeStructuralFilter}
                        />
                    ) : null}

                    {step === ExportWizardStep.LARAVEL_OPTIONS ? (
                        <ExportLaravelOptionsStep
                            laravelVersion={laravelVersion}
                            includeIndexes={laravelIncludeIndexes}
                            includeForeignKeys={laravelIncludeForeignKeys}
                            isExporting={isLaravelExporting}
                            errorCode={laravelErrorCode}
                            onLaravelVersionChange={setLaravelVersion}
                            onIncludeIndexesChange={setLaravelIncludeIndexes}
                            onIncludeForeignKeysChange={
                                setLaravelIncludeForeignKeys
                            }
                        />
                    ) : null}

                    {step === ExportWizardStep.EF_CORE_OPTIONS ? (
                        <ExportEfCoreOptionsStep
                            namespaceValue={efCoreNamespace}
                            dbContextName={efCoreDbContextName}
                            isExporting={isEfCoreExporting}
                            error={efCoreError}
                            success={efCoreSuccess}
                            onNamespaceChange={handleEfCoreNamespaceChange}
                            onDbContextNameChange={
                                handleEfCoreDbContextNameChange
                            }
                            copyDisabled={generatedFileCopyDisabled}
                            registerFooterAction={registerFooterAction}
                        />
                    ) : null}

                    {step === ExportWizardStep.RAILS_RESULT ? (
                        <ExportRailsResultStep
                            isLoading={isRailsExporting}
                            error={railsError}
                            success={railsSuccess}
                            onRetry={handleRailsRetry}
                            copyDisabled={generatedFileCopyDisabled}
                            registerFooterAction={registerFooterAction}
                        />
                    ) : null}

                    {step === ExportWizardStep.DJANGO_RESULT ? (
                        <ExportDjangoResultStep
                            isLoading={isDjangoExporting}
                            error={djangoError}
                            success={djangoSuccess}
                            onRetry={handleDjangoRetry}
                            copyDisabled={generatedFileCopyDisabled}
                            registerFooterAction={registerFooterAction}
                        />
                    ) : null}

                    {step === ExportWizardStep.DRIZZLE_RESULT ? (
                        <ExportDrizzleResultStep
                            isLoading={isDrizzleExporting}
                            error={drizzleError}
                            success={drizzleSuccess}
                            onRetry={handleDrizzleRetry}
                            copyDisabled={generatedFileCopyDisabled}
                            registerFooterAction={registerFooterAction}
                        />
                    ) : null}
                </div>

                {showBackButton ? (
                    <DialogFooter
                        className={cn(
                            'mt-4 shrink-0 gap-2',
                            primaryFooterAction
                                ? '!justify-between'
                                : '!justify-start'
                        )}
                    >
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={handleBack}
                            disabled={isVisualExporting || isLaravelExporting}
                        >
                            {t('export_wizard.back')}
                        </Button>
                        {primaryFooterAction || checkOmissionFooterStep ? (
                            <div
                                className="flex shrink-0 items-center gap-2"
                                data-testid="export-wizard-footer-primary-cluster"
                            >
                                {checkOmissionFooterStep ? (
                                    <div className="flex size-8 shrink-0 items-center justify-center">
                                        {checkOmissionWarningElement}
                                    </div>
                                ) : null}
                                {primaryFooterAction?.type === 'export' ? (
                                    <ExportWizardExportButton
                                        type="button"
                                        onClick={primaryFooterAction.onClick}
                                        disabled={primaryFooterAction.disabled}
                                        loading={isVisualExporting}
                                        data-testid={primaryFooterAction.testId}
                                    />
                                ) : null}
                                {primaryFooterAction?.type === 'continue' ? (
                                    <Button
                                        type="button"
                                        onClick={primaryFooterAction.onClick}
                                        disabled={primaryFooterAction.disabled}
                                        data-testid={primaryFooterAction.testId}
                                    >
                                        {primaryFooterAction.label}
                                    </Button>
                                ) : null}
                                {primaryFooterAction?.type === 'retry' ? (
                                    <Button
                                        type="button"
                                        onClick={primaryFooterAction.onClick}
                                        disabled={primaryFooterAction.disabled}
                                        data-testid={primaryFooterAction.testId}
                                    >
                                        {primaryFooterAction.label}
                                    </Button>
                                ) : null}
                            </div>
                        ) : null}
                    </DialogFooter>
                ) : null}
            </DialogContent>
        </Dialog>
    );
};
