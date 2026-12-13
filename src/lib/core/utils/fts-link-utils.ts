export const createFTSUrl = (host: string, id: string, monitoringPath?: string): string => {
    if (monitoringPath === undefined) {
        // Preserve the legacy conversion from port 8446 to 8449.
        const dashboardHost = host.slice(0, -1) + '9';
        return `${dashboardHost}/ftsmon/#/job/${id}`;
    }

    const dashboard = new URL(host);
    dashboard.port = '8449';
    return `${dashboard.origin}${monitoringPath}/#/job/${id}`;
};
