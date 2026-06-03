import { Faq } from "../types";

export const escapeHTML = (text: string) => {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

export const getDiacriticRegexString = (search: string) => {
  const map: Record<string, string> = {
    'a': '[aàáảãạăằắẳẵặâầấẩẫậ]',
    'd': '[dđ]',
    'e': '[eèéẻẽẹêềếểễệ]',
    'i': '[iìíỉĩị]',
    'o': '[oòóỏõọôồốổỗộơờớởỡợ]',
    'u': '[uùúủũụưừứửữự]',
    'y': '[yỳýỷỹỵ]',
  };

  const escaped = search.replace(/[/\-\\^$*+?.()|[\]{}]/g, '\\$&');
  const normalized = escaped
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase();
  
  let pattern = '';
  for (let i = 0; i < normalized.length; i++) {
    const char = normalized[i];
    if (map[char]) {
      pattern += map[char];
    } else {
      pattern += char;
    }
  }
  return pattern;
};

export const highlightHTML = (html: string, search: string) => {
  if (!search || !search.trim()) return html;
  const pattern = getDiacriticRegexString(search);
  const regex = new RegExp(`(<[^>]+>)|(&[^;]+;)|(${pattern})`, 'gi');
  return html.replace(regex, (match, tag, entity, word) => {
    if (tag) return tag;
    if (entity) return entity;
    return `<span class="text-[#EB5E25] font-bold">${word}</span>`;
  });
};

export const sortDataByPriority = (data: Faq[]) => {
  return data.sort((a,b)=>b.priority - a.priority);
}