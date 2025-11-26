# WEBSITE_SPEC.md - Gradebook (Confidential Grades Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

Gradebook is a grade management system with encrypted results. Statistics are computed without revealing individual student grades.

## Website Structure

### Home Page (/)

**Header:**
- Logo "Gradebook" (click → home)
- Navigation:
  - "Grades" (click → /grades)
  - "Add Grade" (click → /add-grade) - Teacher only
  - "My Grades" (click → /my-grades) - Student only
  - "Statistics" (click → /statistics)
- Role selector: "Student" / "Teacher"
- "Connect Wallet" button

**Hero:**
- Title: "Confidential Grade System"
- Subtitle: "Manage grades with privacy - statistics without individual exposure"
- Button "View Grades" (click → /grades)

**Features:**
- "Encrypted Grades" - individual grades stay private
- "Private Statistics" - class statistics computed without revealing individual data
- "Confidential Aggregation" - aggregate results without exposure
- "Student Privacy" - students control their grade visibility

### Page "Grades" (/grades)

**Student View:**
- Table of your grades:
  - Columns: Course, Assignment, Grade (encrypted, shown as "***"), Date, Actions
  - Button "Decrypt" on each grade
  - Button "Decrypt All" - decrypt all grades (requires confirmation)
  - Filters: by course, by date, by assignment type

**Teacher View:**
- List of students (without grades visible)
- Button "Add Grade" next to each student
- Class statistics (aggregate, encrypted)
- Button "View Statistics" - view class performance (aggregate only)

### Page "Add Grade" (/add-grade) - Teacher Only

**Form:**
- Field "Student" (dropdown or search)
- Field "Course" (dropdown)
- Field "Assignment" (text)
- Field "Grade" (number, 0-100)
  - Will be encrypted automatically
- Field "Comments" (textarea, optional)
- Button "Encrypt & Submit Grade"
  - On click: encrypts grade and submits
  - Shows "Grade added successfully"
  - Redirects to /grades

### Page "My Grades" (/my-grades) - Student Only

**Grade Overview:**
- Overall average (encrypted, button "Decrypt")
- Grade distribution chart (encrypted percentages)
- Recent grades list (encrypted)

**Grade Details:**
- Table with all grades
- Each grade shows as "***" until decrypted
- Button "Decrypt Grade" on each row
- Button "Decrypt All Grades" - decrypt everything (requires confirmation)

### Page "Statistics" (/statistics)

**Class Statistics** (Teacher View):
- Average grade (encrypted aggregate)
- Grade distribution (chart, encrypted)
- Top performers (without revealing exact grades)
- Improvement trends (aggregate data)
- Button "Generate Report" - export statistics

**My Statistics** (Student View):
- Your average (encrypted, button "Decrypt")
- Grade trends (encrypted)
- Comparison to class average (encrypted, without revealing individual data)
- Button "Decrypt My Stats"

## Common UI Elements

### Modals

**Modal "Grade Details":**
- Course name
- Assignment name
- Grade (encrypted, button "Decrypt")
- Date
- Comments
- Button "Close"

**Modal "Decrypt Grade":**
- Warning: "Decrypting will reveal your grade. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

**Modal "Class Statistics":**
- Aggregate statistics (no individual data)
- Charts and graphs
- Export options
- Button "Close"

### Notifications

- "Grade added successfully" (green)
- "Grade decrypted" (info)
- "New grade received" (blue)

### Loading

- "Encrypting grade..."
- "Submitting grade..."
- "Decrypting grade..."
- "Calculating statistics..."

## Navigation

- `/` - Home
- `/grades` - Grades
- `/add-grade` - Add grade (Teacher)
- `/my-grades` - My grades (Student)
- `/statistics` - Statistics

## Design

- Clean, academic design
- Blue/white color scheme
- Clear tables and charts
- Encrypted data as "***"
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for grade encryption
- Display encrypted grades as "***"
- Role-based access (Student/Teacher)
- Aggregate statistics computation
- Decryption on student request
- Export functionality for reports

