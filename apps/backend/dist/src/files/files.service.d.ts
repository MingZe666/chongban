export declare class FilesService {
    buildUploadResponse(file: Express.Multer.File): {
        filename: string;
        path: string;
        url: string;
        mimeType: string;
        size: number;
    };
}
