/* eslint-disable react-refresh/only-export-components -- export marker id scope provider and hooks */
import React, { createContext, useContext } from 'react';

const flowMarkerIdPrefixContext = createContext('');

export const FlowMarkerIdPrefixProvider: React.FC<
    React.PropsWithChildren<{ readonly prefix: string }>
> = ({ prefix, children }) => (
    <flowMarkerIdPrefixContext.Provider value={prefix}>
        {children}
    </flowMarkerIdPrefixContext.Provider>
);

export const useFlowMarkerIdPrefix = (): string =>
    useContext(flowMarkerIdPrefixContext);

export const scopeFlowMarkerId = (prefix: string, markerId: string): string =>
    prefix.length > 0 ? `${prefix}${markerId}` : markerId;
