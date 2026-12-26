import React from 'react';
import { Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button, type ButtonProps } from '@/components/button/button';
import { Spinner } from '@/components/spinner/spinner';

interface ExportWizardExportButtonProps extends ButtonProps {
    loading?: boolean;
}

export const ExportWizardExportButton = React.forwardRef<
    HTMLButtonElement,
    ExportWizardExportButtonProps
>(({ children, loading = false, ...props }, ref) => {
    const { t } = useTranslation();

    return (
        <Button ref={ref} aria-busy={loading || undefined} {...props}>
            {loading ? (
                <Spinner className="mr-1 size-4 text-current" />
            ) : (
                <Download className="mr-1 size-4" aria-hidden />
            )}
            {children ?? t('export_wizard.export')}
        </Button>
    );
});

ExportWizardExportButton.displayName = 'ExportWizardExportButton';
