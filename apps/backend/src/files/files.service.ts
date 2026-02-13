import { Injectable } from '@nestjs/common';

@Injectable()
export class FilesService {
	buildUploadResponse(file: Express.Multer.File) {
		return {
			filename: file.filename,
			path: file.path,
			url: `/uploads/${file.filename}`,
			mimeType: file.mimetype,
			size: file.size,
		};
	}
}
