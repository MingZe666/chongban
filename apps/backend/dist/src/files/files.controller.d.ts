import { FilesService } from './files.service';
export declare class FilesController {
    private readonly filesService;
    constructor(filesService: FilesService);
    uploadFile(file: Express.Multer.File): {
        filename: string;
        path: string;
        url: string;
        mimeType: string;
        size: number;
    };
}
