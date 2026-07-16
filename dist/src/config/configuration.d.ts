declare const _default: () => {
    env: string | undefined;
    port: number;
    database: {
        url: string | undefined;
    };
    auth: {
        hashLength: number;
        timeCost: number;
        memoryCost: number;
        jwt: {
            expirationInterval: number;
            secret: string;
            audience: string;
            issuer: string;
        };
    };
};
export default _default;
export interface ServerConfig {
    env: string;
    port: number;
    database: DatabaseConfig;
}
export interface DatabaseConfig {
    url: string;
}
