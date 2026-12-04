/* MEQ Gemini Grader — Local-only API key (localStorage 'nle.geminiKey'), never synced or committed */
(function () {
  'use strict';

  const KEY_STORAGE = 'nle.geminiKey';
  const MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];
  let workingModel = null;

  function getKey() {
    try {
      return (localStorage.getItem(KEY_STORAGE) || '').trim();
    } catch (_) {
      return '';
    }
  }

  function setKey(val) {
    try {
      const v = String(val || '').trim();
      if (v) localStorage.setItem(KEY_STORAGE, v);
      else localStorage.removeItem(KEY_STORAGE);
      workingModel = null;
    } catch (_) {}
  }

  function hasKey() {
    return !!getKey() && (typeof navigator === 'undefined' || navigator.onLine !== false);
  }

  function buildPrompt({ question, answerKey, points, userAnswer, lang }) {
    const keysText = (answerKey || []).map((k, i) => `[${i}] ${k}`).join('\n');
    if (lang === 'en') {
      return `You are a medical school examiner grading a PLO 12.2 MEQ (Search x Approach) paper-appraisal question.
Grade the student's answer fairly against the answerKey below (focus on conceptual accuracy; exact wording is not required).

Question:
${question}

Max points: ${points}

Scoring answerKey (indexed):
${keysText}

Student's answer:
${userAnswer || '(No answer)'}

Respond ONLY with valid JSON in this exact format:
{
  "score": <number from 0 to ${points}>,
  "max": ${points},
  "hits": [<array of integer indices from answerKey that the student covered>],
  "missing": [<array of short missing key points in English, max 4 items>],
  "feedback": "<short constructive feedback in English, 1-2 sentences>"
}`;
    }
    return `คุณคืออาจารย์แพทย์ผู้ตรวจข้อสอบ PLO 12.2 MEQ (Search x Approach)
จงตรวจคำตอบของนิสิตเทียบกับเกณฑ์ answerKey ด้านล่างอย่างยุติธรรม (เน้นความถูกต้องเชิงเนื้อหา ไม่จำเป็นต้องตรงคำเป๊ะ)

คำถาม:
${question}

คะแนนเต็ม: ${points}

เกณฑ์ answerKey (ระบุ index):
${keysText}

คำตอบของนิสิต:
${userAnswer || '(ไม่ได้ตอบ)'}

ตอบกลับเป็น JSON เท่านั้นตามรูปแบบนี้:
{
  "score": <ตัวเลข 0 ถึง ${points}>,
  "max": ${points},
  "hits": [<array ของ index (int) ใน answerKey ที่นิสิตตอบครอบคลุม>],
  "missing": [<array ของประเด็นสำคัญที่ยังขาด สั้น ๆ ภาษาไทย ไม่เกิน 4 ข้อ>],
  "feedback": "<คำแนะนำสั้น ๆ กระชับ 1-2 ประโยค ภาษาไทย>"
}`;
  }

  function extractJson(txt) {
    const clean = String(txt || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
    try {
      return JSON.parse(clean);
    } catch (_) {
      const m = clean.match(/\{[\s\S]*\}/);
      if (m) return JSON.parse(m[0]);
      throw new Error('รูปแบบผลลัพธ์จาก Gemini ไม่ใช่ JSON');
    }
  }

  async function callModel(model, key, prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': key
      },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.15,
          responseMimeType: 'application/json'
        }
      })
    });
    if (!res.ok) {
      const err = new Error(`Gemini API HTTP ${res.status}`);
      err.status = res.status;
      throw err;
    }
    const data = await res.json();
    const text = data && data.candidates && data.candidates[0] &&
      data.candidates[0].content && data.candidates[0].content.parts &&
      data.candidates[0].content.parts.map(p => p.text || '').join('');
    if (!text) throw new Error('Gemini ไม่ได้ส่งข้อความกลับมา');
    return extractJson(text);
  }

  async function grade(payload) {
    const key = getKey();
    if (!key) throw new Error('ยังไม่ได้ตั้งค่า Gemini API key');
    const prompt = buildPrompt(payload);
    const tryList = workingModel ? [workingModel, ...MODELS.filter(m => m !== workingModel)] : MODELS;
    let lastErr = null;
    for (const model of tryList) {
      try {
        const raw = await callModel(model, key, prompt);
        workingModel = model;
        const max = Number(payload.points || raw.max || 0);
        const keyLen = (payload.answerKey || []).length;
        const hits = Array.isArray(raw.hits)
          ? [...new Set(raw.hits.map(n => parseInt(n, 10)).filter(n => Number.isInteger(n) && n >= 0 && n < keyLen))]
          : [];
        const score = Math.max(0, Math.min(max, Number(raw.score || 0)));
        const missing = Array.isArray(raw.missing) ? raw.missing.map(String).slice(0, 5) : [];
        const feedback = String(raw.feedback || '').trim();
        return { score, max, hits, missing, feedback, model };
      } catch (e) {
        lastErr = e;
        if (e.status === 401 || e.status === 403) break; // invalid key, don't retry other models
      }
    }
    throw lastErr || new Error('เรียก Gemini ไม่สำเร็จ');
  }

  window.MEQ_GEMINI = {
    KEY_STORAGE,
    getKey,
    setKey,
    hasKey,
    grade
  };
})();
