/** @module components/screen/devices */
export type TpScreenDevice = "phone-portrait" | "phone-landscape" | "tablet-portrait" | "tablet-landscape" | "laptop" | "desktop" | "default" | "16:9" | "3:2" | "4:3" | "1:1" | "3:4" | "2:3" | "9:16";
export declare const TP_SCREEN_DEVICES: {
    readonly "phone-portrait": {
        readonly label: "Phone portrait";
        readonly width: 390;
        readonly height: 844;
    };
    readonly "phone-landscape": {
        readonly label: "Phone landscape";
        readonly width: 844;
        readonly height: 390;
    };
    readonly "tablet-portrait": {
        readonly label: "Tablet portrait";
        readonly width: 768;
        readonly height: 1024;
    };
    readonly "tablet-landscape": {
        readonly label: "Tablet landscape";
        readonly width: 1024;
        readonly height: 768;
    };
    readonly laptop: {
        readonly label: "Laptop";
        readonly width: 1366;
        readonly height: 768;
    };
    readonly desktop: {
        readonly label: "Desktop";
        readonly width: 1920;
        readonly height: 1080;
    };
    readonly default: {
        readonly label: "default";
        readonly width: 0;
        readonly height: 0;
    };
    readonly "16:9": {
        readonly label: "16:9";
        readonly width: 16;
        readonly height: 9;
    };
    readonly "3:2": {
        readonly label: "3:2";
        readonly width: 3;
        readonly height: 2;
    };
    readonly "4:3": {
        readonly label: "4:3";
        readonly width: 4;
        readonly height: 3;
    };
    readonly "1:1": {
        readonly label: "1:1";
        readonly width: 1;
        readonly height: 1;
    };
    readonly "3:4": {
        readonly label: "3:4";
        readonly width: 3;
        readonly height: 4;
    };
    readonly "2:3": {
        readonly label: "2:3";
        readonly width: 2;
        readonly height: 3;
    };
    readonly "9:16": {
        readonly label: "9:16";
        readonly width: 9;
        readonly height: 16;
    };
};
/** Resolve an optional device attribute without loading the preview UI. */
export declare function screenDevice(value: string | null): TpScreenDevice;
