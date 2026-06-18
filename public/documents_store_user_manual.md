# Document Vault & Workspace — End User Manual

Welcome to the **Personal Document Vault & Workspace**, a secure, single-tenant web application designed to help you store, preview, organize, and manage your digital documents, ID cards, receipts, and screenshots.

---

## Table of Contents
1. [Getting Started & Sign In](#1-getting-started--sign-in)
2. [Dashboard Layout & Navigation](#2-dashboard-layout--navigation)
3. [Uploading Documents](#3-uploading-documents)
4. [Searching & Filtering Files](#4-searching--filtering-files)
5. [Document Previews & Actions](#5-document-previews--dont-use-placeholders)
6. [Managing Categories](#6-managing-categories)
7. [Security & Session Management](#7-security--session-management)

---

## 1. Getting Started & Sign In

To protect your personal files, the vault is locked by default and requires administrative authentication.

* **Accessing the Vault**: Open your web browser and navigate to the application URL (typically `http://localhost:3000` during local development).
* **Unlocking the Vault**: Enter your **Admin Password** on the login screen.
* **Staying Logged In**: Check the **Remember Me** box before submitting to remain authenticated on your device for up to **7 days**.
* **Automatic Security Logouts**: If you do not choose "Remember Me", you will be automatically signed out after a period of inactivity (default is 30 minutes) to prevent unauthorized access if you leave your browser open.

---

## 2. Dashboard Layout & Navigation

Once unlocked, the dashboard presents a clean, responsive workspace:
1. **Header Bar**: Displays the application branding, active database status indicator, **Settings** panel, and a **Sign Out** button.
2. **Database Status Indicator**:
   * <span style="color:#10b981">●</span> **Vercel Blob Connected**: Active in production, securely saving files directly to cloud storage.
   * <span style="color:#f59e0b">●</span> **Local Disk Active**: Running in development mode, storing files in the local filesystem.
   * <span style="color:#ef4444">●</span> **Storage Offline**: Indicates configuration errors (e.g. missing connection credentials).
3. **Upload Zone**: A drag-and-drop cards panel to add files.
4. **Category Filter Tabs**: Quick filter badges matching your custom categories.
5. **Search Bar & Layout Toggle**: Global search field and switches to alternate between **List** and **Grid** layouts.

---

## 3. Uploading Documents

You can upload files in two ways:
* **Drag-and-Drop**: Drag a file from your desktop and drop it directly onto the dashed **Upload Zone** box.
* **Manual Browse**: Click anywhere inside the dashed zone to open your device's native file explorer.

### Upload Options & Fields
After selecting a file, you can customize the following metadata before executing the upload:
* **Document Display Name**: Give the file a friendly, descriptive name (e.g. `Passport Scan`). The original file extension will be preserved automatically.
* **Category**: Select an existing category, or choose `+ Create New Category...` to type a new category folder name on the fly.
* **Expiry Date (Optional)**: Set a future date on which the document will expire. This is highly useful for tracking IDs, driving licenses, or insurance policies.
* **Extracted Search Keywords**: The system automatically runs background OCR (Optical Character Recognition) on uploaded images to index printed words. You can review, add, or edit these keywords in this text box to make the file easier to find later. For PDFs, the system parses and extracts text keywords automatically upon upload.

Click **Upload** to save the document to the vault.

---

## 4. Searching & Filtering Files

The vault includes a powerful search and sorting engine to help you find files in seconds:

* **Global Search Bar**: Type keywords to perform a live-search across all documents. The search matches against:
  * Document display name
  * File format extensions (e.g., `pdf`, `png`, `csv`)
  * Category names
  * Extracted text content (OCR index keywords)
* **Category Tabs**: Filter the visible files by clicking category tabs (e.g. "Work Docs", "Travel", "Personal"). Clicking "All Documents" clears category filters.
* **Layout Switcher**: Toggle between a dense **List View** (great for inspecting metadata, sizes, and upload times) and a **Grid View** (ideal for viewing thumbnail previews of visual items).
* **Document Expiration Banner**: If any documents have expired or are expiring within 30 days, a warning banner will appear at the top of the list. Click **Show Details** to review the affected files and trigger actions or previews.

---

## 5. Document Previews & Actions

### In-App Document Previews
Clicking on a document cards or using the **Preview** button opens a high-fidelity lightbox preview supporting various file types directly in the browser:
* **Images**: Visual rendering of PNG, JPEG, GIF, SVG, and WebP files.
* **PDFs**: A secure, integrated PDF frame that allows reading documents page-by-page.
* **Text / Code**: Live previewing of plain text (`.txt`), markdown (`.md`), JSON, JavaScript, TypeScript, CSS, and logs.
* **CSV Spreadsheets**: Displays spreadsheets in an interactive **Grid View** complete with row/column indexes, search filters, and header toggle features, or toggles back to raw comma-separated values.
* **Other Formats**: Displays a download prompt for formats that cannot be read in the browser (e.g., zip archives).

### Document Context Actions
Click the vertical ellipsis button (**⋮**) on any file to open the action menu:
* <span style="font-weight:bold">Preview (👁️)</span>: Launches the fullscreen file reader.
* <span style="font-weight:bold">Download (📥)</span>: Downloads the original file to your device.
* <span style="font-weight:bold">Share Document (✉️)</span>: Uses your browser's native Web Share API to send the file via email, messaging apps, or AirDrop.
* <span style="font-weight:bold">Generate Signed Share Link (🔗)</span>: Generates a temporary, secure URL. You can select link validity durations (e.g., 1 hour, 1 day) and copy it to send to external users.
* <span style="font-weight:bold">Edit Details (✏️)</span>: Edit the document's display name, category, or expiry date.
* <span style="font-weight:bold">Delete (🗑️)</span>: Permanently deletes the file from the vault.

---

## 6. Managing Categories

You can manage your custom categories by clicking the **Settings** button in the header and navigating to **Category Management**:
* **Creating a Category**: Click `Create Category`, input a category name, select an emoji preset or type in a custom symbol, and save.
* **Renaming/Editing a Category**: Click the edit pencil icon next to any custom category to update its text name or change its display emoji.
* **Deleting a Category**: Click the delete trash icon next to a category name. All documents currently assigned to that category will automatically revert to **Uncategorized** (no files are deleted in this process).

---

## 7. Security & Session Management

Vault settings are accessible by clicking the **Settings** button in the top navigation bar:
* **Session Timeout Duration**: Adjust how long the system will allow inactivity before logging you out. Preset intervals include 15 minutes, 30 minutes, 1 hour, 4 hours, or never. *(Note: This setting is automatically disabled if you checked "Remember Me" during login).*
* **Change Admin Password**: Type your current password, followed by your new password twice, to update the security key.
  * *Development mode*: The change writes directly to your local `.env.local` file.
  * *Production mode*: Writes directly to active application container memory. If deployed to Vercel, remember to update the `ADMIN_PASSWORD` variable in your hosting dashboard settings so that the password change persists across updates and redeployments.
