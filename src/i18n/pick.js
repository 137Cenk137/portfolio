/** Pick the current language's text from a { en, tr } object (plain strings pass through). */
export function pick(value, lang) {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value[lang] ?? value.en) : value;
}
