// Extension and first bytes must agree: PDF, legacy DOC (OLE) or DOCX (zip).
const SIGNATURES = {
  pdf: [0x25, 0x50, 0x44, 0x46],
  doc: [0xd0, 0xcf, 0x11, 0xe0],
  docx: [0x50, 0x4b, 0x03, 0x04],
};

export const resumeExtension = (name) =>
  /\.(pdf|docx?)$/i.exec(name || "")?.[1].toLowerCase();

export const isResumeFile = (name, bytes) =>
  !!SIGNATURES[resumeExtension(name)]?.every((b, i) => bytes[i] === b);
