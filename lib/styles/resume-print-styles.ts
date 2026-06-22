/**
 * Print styles for Resume Builder
 * Applied when user prints to PDF using Ctrl+P / Cmd+P
 */

export const resumePrintStyles = `
@media print {
  /* Hide non-print elements */
  body > * {
    display: none !important;
  }
  
  /* Show only the resume preview */
  #resume-preview-container,
  #resume-preview-container * {
    display: block !important;
    visibility: visible !important;
  }

  /* Page setup for A4 */
  @page {
    size: A4;
    margin: 0;
    padding: 0;
  }

  /* Resume container */
  #resume-preview-container {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    background: white;
    color: black;
  }

  /* Remove shadows and borders for print */
  .resume-page {
    box-shadow: none !important;
    border: none !important;
    page-break-after: auto;
  }

  /* Ensure text is black for printing */
  * {
    color: black !important;
    background: white !important;
    box-shadow: none !important;
  }

  /* Links as text only */
  a {
    text-decoration: none;
    color: black;
  }

  /* No page breaks within sections */
  section {
    page-break-inside: avoid;
  }

  /* Prevent orphaned/widowed lines */
  h2, h3 {
    page-break-after: avoid;
  }

  /* Consistent spacing */
  p {
    margin-bottom: 0;
  }
}
`;
