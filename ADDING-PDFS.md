# Adding PDF Links to Your Books

Currently, the app displays book information but doesn't link to the actual PDF files. Here's how to add them:

## Option 1: Host PDFs in Public Folder (Simple but Large)

### Steps:

1. Create a folder: `/public/books/`
2. Copy your PDF files there
3. Update each book in `/lib/books-data.ts`:

```typescript
{
  id: '1',
  title: '30 Lessons For Those Who Fast',
  fileName: '30 Lessons For Those Who Fast.pdf',
  pdfUrl: '/books/30 Lessons For Those Who Fast.pdf', // Add this
  category: 'Fiqh',
  // ... rest of the book data
}
```

4. Update the BookCard component to add a download/view button

**Pros**: Simple, works offline when installed as PWA  
**Cons**: Large deployment size, slower builds

## Option 2: Host PDFs Externally (Recommended)

### Best Services:

- **Google Drive**: Free, reliable
- **Cloudflare R2**: Free 10GB
- **AWS S3**: Pay as you go
- **Vercel Blob**: Integrated with Vercel

### Steps for Google Drive:

1. Upload PDFs to Google Drive
2. Set sharing to "Anyone with link can view"
3. Get the shareable link
4. Convert to direct download link:
   ```
   Original: https://drive.google.com/file/d/FILE_ID/view
   Direct: https://drive.google.com/uc?export=download&id=FILE_ID
   ```
5. Add to books-data.ts:
   ```typescript
   pdfUrl: "https://drive.google.com/uc?export=download&id=FILE_ID";
   ```

## Option 3: External Islamic Library APIs

Consider integrating with existing digital libraries:

- Internet Archive (archive.org)
- Maktabah Shamela
- Other Islamic digital libraries

## Updating the UI to Support PDFs

### 1. Update TypeScript Interface

`/lib/types.ts`:

```typescript
export interface Book {
  id: string;
  title: string;
  fileName: string;
  pdfUrl?: string; // Add this
  category: string;
  // ... rest
}
```

### 2. Update BookCard Component

`/components/BookCard.tsx` - Add a button:

```typescript
{book.pdfUrl && (
  <a
    href={book.pdfUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="mt-4 w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-center inline-block"
  >
    📖 Read Book
  </a>
)}
```

## Future: Advanced PDF Features

### Read Online

Use PDF.js to display PDFs in the browser:

```bash
npm install pdfjs-dist
```

### Save Reading Progress

Use localStorage or a database to track:

- Current page
- Bookmarks
- Highlights
- Notes

### Offline Support

Use Service Workers to cache PDFs for offline reading.

## Security Considerations

- Don't host copyrighted material without permission
- Use authentication if needed
- Consider rate limiting
- Implement proper CORS headers

## Cost Considerations

### Free Options:

- Google Drive: 15GB free
- Cloudflare R2: 10GB free
- GitHub LFS: 1GB free

### Paid Options:

- Vercel Blob: $0.15/GB
- AWS S3: ~$0.023/GB
- Backblaze B2: $0.005/GB

## Need Help?

1. Start with Option 2 (External Hosting)
2. Use Google Drive for simplicity
3. Add PDF links gradually
4. Test with a few books first

---

**Note**: The current app works great for browsing and organizing. Adding PDFs is optional and can be done later!
