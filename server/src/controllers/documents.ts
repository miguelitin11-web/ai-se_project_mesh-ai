import type { Request, Response } from 'express';
import { readFileSync } from 'fs';
import Document from '../models/document.js';
import Chunk from '../models/chunk.js';
import { chunkText } from '../utils/chunk.js';
import { createEmbedding } from '../utils/embeddings.js';
import { PDFParse } from 'pdf-parse';
import { getCacheValue, setCacheValue, deleteCacheValue } from '../utils/cache.js';

export const getDocuments = async (req: Request, res: Response): Promise<void> => {
  const cacheKey = `documents-list:${req.user!.userId}`;
  const cached =  getCacheValue(cacheKey);

  // If present, send a response with the cached value and return
  if (cached) {
    res.status(200).json(cached);
    return;
  }

  // If nothing was cached, make the request as usual
  const documents = await Document.find({ userId: req.user!.userId });

  // Set the cache
  const responseData = { success: true, data: documents, error: null};
  setCacheValue(cacheKey, responseData, 30 * 1000);

  res.status(200).json(responseData);
  return;
};


export const uploadDocument = async (req: Request, res: Response) => {
 if (!req.file) {
   res.status(400).send({
     success: false,
     data: null,
     error: { message: 'File is required' },
   });
   
   return;
 }

  // Extract the title from the body, or req.file.originalname
 const title = req.body.title || req.file.originalname;

 const dataBuffer = readFileSync(req.file.path);
 const parser = new PDFParse({ data: dataBuffer });
const pdfData = await parser.getText();
 const text = pdfData.text;
 const chunks = chunkText(text);

 // Create a Document document. See the models/document.ts
 const document = await Document.create({
   title,
   fileName: req.file.originalname,
   userId: req.user!.userId,
 });

 const cacheKey = `documents-list:${req.user!.userId}`;

deleteCacheValue(cacheKey);

 await Promise.all(
   chunks.map(async (chunkContent) => {
     const embedding = await createEmbedding(chunkContent);

     return Chunk.create({
       documentId: document._id,
       text: chunkContent,
       embedding,
     });
   })
 );

 res.status(201).send({
   success: true,
   data: document,
   error: null,
 });
};

export const getDocumentById = (req: Request, res: Response): void => {
  const documentId = req.params.id;

  res.status(200).json({
    success: true,
    data: {
      id: documentId,
      title: "New Document",
      createdAt: "2026-01-01T00:00:00Z"
    },
    error: null
  });
};

export const deleteDocument = async (req: Request, res: Response): Promise<void> => {
  const documentId = req.params.id;
const deletedDocument = await Document.findOneAndDelete({
  _id: documentId,
  userId: req.user!.userId,
});
if (!deletedDocument) {
  res.status(404).json({
    success: false,
    data: null,
    error: { message: 'Document not found' },
  });
  return;
}
 const cacheKey = `documents-list:${req.user!.userId}`;

deleteCacheValue(cacheKey);
await Chunk.deleteMany({ documentId: deletedDocument._id });
  res.status(200).json({
    success: true,
   data: documentId,
   error: null,
});
}
