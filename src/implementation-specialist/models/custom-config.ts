export interface CustomConfig {
    configKey: string;
    configValue: string;
    displayOrder: number;
}

export const emptyCustomConfig: CustomConfig = {
    configKey: '',
    configValue: '',
    displayOrder: 0
}