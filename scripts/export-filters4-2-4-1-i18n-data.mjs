/**
 * Export wizard filter + CHECK omission strings for EXPORT-FILTERS4.2.4.1
 */
import { OMISSION_EXTRAS } from './export-filters4-2-4-1-i18n-extras.mjs';

export default {
    ar: {
        filter: {
            back: 'رجوع',
            mode: {
                none: 'بدون فلتر',
                current: 'الفلتر الحالي',
                custom: 'فلتر مخصص',
                saved: 'فلتر محفوظ',
            },
            trigger: {
                none: 'فلتر التصدير',
                current: 'فلتر المحرر الحالي',
                custom: 'فلتر تصدير مخصص',
                saved: 'فلتر محفوظ: {{name}}',
                saved_missing: 'الفلتر المحفوظ غير متاح',
            },
            custom: { use_draft: 'استخدام هذا الفلتر المخصص' },
            saved: {
                search_placeholder: 'البحث في الفلاتر…',
                search_aria: 'البحث في الفلاتر المحفوظة',
                empty: 'لا توجد فلاتر محفوظة بعد.',
                invalid: 'هذا الفلتر المحفوظ غير صالح لهذا المخطط.',
            },
            block: {
                custom_inactive: 'أضف شرطًا كاملاً أو اختر وضع فلتر آخر.',
                current_inactive: 'فلتر المحرر فارغ. اختر فلتر تصدير آخر.',
                saved_missing: 'هذا الفلتر المحفوظ لم يعد متاحًا.',
                saved_invalid: 'لا يمكن تطبيق هذا الفلتر المحفوظ.',
                too_complex: 'هذا الفلتر معقد جدًا للتصدير.',
                invalid_references:
                    'يشير هذا الفلتر إلى عناصر مفقودة في المخطط.',
            },
        },
        check_omission: {
            warning: {
                trigger_aria_one: 'قيد CHECK واحد مستبعد من هذا التصدير',
                trigger_aria_other:
                    '{{count}} قيود CHECK مستبعدة من هذا التصدير',
            },
            tooltip: {
                title_one: 'قيد CHECK واحد مستبعد',
                title_other: '{{count}} قيود CHECK مستبعدة',
                excluded_field_one:
                    'يستخدم هذا القيد حقلاً مستبعدًا بواسطة الفلتر.',
                excluded_field_other:
                    'تستخدم هذه القيود حقولًا مستبعدة بواسطة الفلتر.',
                unverified_one:
                    'تعذّر تحديد الحقول المستخدمة في هذا القيد بشكل مؤكد.',
                unverified_other:
                    'تعذّر تحديد الحقول المستخدمة في هذه القيود بشكل مؤكد.',
                invalid_expression_one: 'تعذّر التحقق من صحة هذا القيد.',
                invalid_expression_other: 'تعذّر التحقق من صحة هذه القيود.',
                local_policy:
                    'تحليل CHECK غير متاح للمخططات المحلية عند تصدير جداول جزئية.',
                service_unavailable:
                    'خدمة التحليل غير متاحة مؤقتًا. استُبعدت القيود غير المتحقق منها احتياطًا.',
                unsupported_dialect: 'تحليل CHECK غير مدعوم لهذا اللهجة.',
                resource_limit:
                    'المخطط كبير جدًا للتحليل. استُبعدت القيود غير المتحقق منها.',
                show_details: 'انقر للاطلاع على التفاصيل.',
            },
            popover: {
                title_one: 'قيد CHECK مستبعد ({{count}})',
                title_other: 'قيود CHECK مستبعدة ({{count}})',
                close_aria: 'إغلاق تفاصيل استبعاد CHECK',
            },
            detail: {
                excluded_field_one: 'حقل مستبعد بواسطة الفلتر: {{field}}',
                excluded_fields_other: 'حقول مستبعدة بواسطة الفلتر: {{fields}}',
                excluded_field_unknown:
                    'يستخدم هذا القيد حقولًا مستبعدة بواسطة الفلتر.',
                unverified: 'تعذّر تحديد تبعيات هذا القيد.',
                invalid_expression: 'تعذّر التحقق من صحة هذا القيد.',
                unsupported_dialect: 'تحليل CHECK غير مدعوم لهذا اللهجة.',
                analysis_unavailable: 'تعذّر التحقق من هذا القيد لهذا التصدير.',
                resource_limit:
                    'تعذّر تحليل هذا القيد لأن المخطط تجاوز حدود التحليل.',
            },
        },
    },
    bn: {
        filter: {
            back: 'পিছনে',
            mode: {
                none: 'কোনো ফিল্টার নেই',
                current: 'বর্তমান ফিল্টার',
                custom: 'কাস্টম ফিল্টার',
                saved: 'সংরক্ষিত ফিল্টার',
            },
            trigger: {
                none: 'রপ্তানি ফিল্টার',
                current: 'সম্পাদকের বর্তমান ফিল্টার',
                custom: 'কাস্টম রপ্তানি ফিল্টার',
                saved: 'সংরক্ষিত ফিল্টার: {{name}}',
                saved_missing: 'সংরক্ষিত ফিল্টার অনুপলব্ধ',
            },
            custom: { use_draft: 'এই কাস্টম ফিল্টার ব্যবহার করুন' },
            saved: {
                search_placeholder: 'ফিল্টার খুঁজুন…',
                search_aria: 'সংরক্ষিত ফিল্টার খুঁজুন',
                empty: 'এখনও কোনো সংরক্ষিত ফিল্টার নেই।',
                invalid: 'এই সংরক্ষিত ফিল্টারটি এই ডায়াগ্রামের জন্য অবৈধ।',
            },
            block: {
                custom_inactive:
                    'একটি সম্পূর্ণ শর্ত যোগ করুন অথবা অন্য ফিল্টার মোড বেছে নিন।',
                current_inactive:
                    'সম্পাদকের ফিল্টার খালি। অন্য রপ্তানি ফিল্টার বেছে নিন।',
                saved_missing: 'এই সংরক্ষিত ফিল্টার আর উপলব্ধ নেই।',
                saved_invalid: 'এই সংরক্ষিত ফিল্টার প্রয়োগ করা যাবে না।',
                too_complex: 'এই ফিল্টার রপ্তানির জন্য খুব জটিল।',
                invalid_references:
                    'এই ফিল্টার ডায়াগ্রামে অনুপস্থিত আইটেমের দিকে নির্দেশ করে।',
            },
        },
        check_omission: omissionBn(),
    },
    gu: {
        filter: filterHiGu(),
        check_omission: omissionGu(),
    },
    hi: {
        filter: {
            back: 'वापस',
            mode: {
                none: 'कोई फ़िल्टर नहीं',
                current: 'वर्तमान फ़िल्टर',
                custom: 'कस्टम फ़िल्टर',
                saved: 'सहेजा गया फ़िल्टर',
            },
            trigger: {
                none: 'निर्यात फ़िल्टर',
                current: 'संपादक का वर्तमान फ़िल्टर',
                custom: 'कस्टम निर्यात फ़िल्टर',
                saved: 'सहेजा गया फ़िल्टर: {{name}}',
                saved_missing: 'सहेजा गया फ़िल्टर उपलब्ध नहीं',
            },
            custom: { use_draft: 'यह कस्टम फ़िल्टर उपयोग करें' },
            saved: {
                search_placeholder: 'फ़िल्टर खोजें…',
                search_aria: 'सहेजे गए फ़िल्टर खोजें',
                empty: 'अभी तक कोई सहेजा फ़िल्टर नहीं।',
                invalid: 'यह सहेजा फ़िल्टर इस आरेख के लिए अमान्य है।',
            },
            block: {
                custom_inactive:
                    'पूरी शर्त जोड़ें या कोई अन्य फ़िल्टर मोड चुनें।',
                current_inactive:
                    'संपादक फ़िल्टर खाली है। कोई अन्य निर्यात फ़िल्टर चुनें।',
                saved_missing: 'यह सहेजा फ़िल्टर अब उपलब्ध नहीं है।',
                saved_invalid: 'यह सहेजा फ़िल्टर लागू नहीं किया जा सकता।',
                too_complex: 'यह फ़िल्टर निर्यात के लिए बहुत जटिल है।',
                invalid_references:
                    'यह फ़िल्टर आरेख में गायब वस्तुओं का संदर्भ देता है।',
            },
        },
        check_omission: omissionHi(),
    },
    hr: {
        filter: filterHr(),
        check_omission: omissionHr(),
    },
    id_ID: {
        filter: filterId(),
        check_omission: omissionId(),
    },
    ja: {
        check_omission: omissionJa(),
    },
    ko_KR: {
        check_omission: omissionKo(),
    },
    mr: {
        filter: filterMr(),
        check_omission: omissionMr(),
    },
    ne: {
        filter: filterNe(),
        check_omission: omissionNe(),
    },
    pt_BR: {
        check_omission: omissionPt(),
    },
    ru: {
        filter: filterRu(),
        check_omission: omissionRu(),
    },
    te: {
        filter: filterTe(),
        check_omission: omissionTe(),
    },
    tr: {
        filter: filterTr(),
        check_omission: omissionTr(),
    },
    uk: {
        filter: filterUk(),
        check_omission: omissionUk(),
    },
    vi: {
        filter: filterVi(),
        check_omission: omissionVi(),
    },
};

function filterHiGu() {
    return {
        back: 'પાછા',
        mode: {
            none: 'ફિલ્ટર નહીં',
            current: 'વર્તમાન ફિલ્ટર',
            custom: 'કસ્ટમ ફિલ્ટર',
            saved: 'સાચવેલો ફિલ્ટર',
        },
        trigger: {
            none: 'નિકાસ ફિલ્ટર',
            current: 'સંપાદકનો વર્તમાન ફિલ્ટર',
            custom: 'કસ્ટમ નિકાસ ફિલ્ટર',
            saved: 'સાચવેલો ફિલ્ટર: {{name}}',
            saved_missing: 'સાચવેલો ફિલ્ટર ઉપલબ્ધ નથી',
        },
        custom: { use_draft: 'આ કસ્ટમ ફિલ્ટર વાપરો' },
        saved: {
            search_placeholder: 'ફિલ્ટર શોધો…',
            search_aria: 'સાચવેલા ફિલ્ટર શોધો',
            empty: 'હજી સુધી કોઈ સાચવેલો ફિલ્ટર નથી.',
            invalid: 'આ સાચવેલો ફિલ્ટર આ આકૃતિ માટે અમાન્ય છે.',
        },
        block: {
            custom_inactive:
                'સંપૂર્ણ શરત ઉમેરો અથવા બીજી ફિલ્ટર પદ્ધતિ પસંદ કરો.',
            current_inactive:
                'સંપાદક ફિલ્ટર ખાલી છે. બીજો નિકાસ ફિલ્ટર પસંદ કરો.',
            saved_missing: 'આ સાચવેલો ફિલ્ટર હવે ઉપલબ્ધ નથી.',
            saved_invalid: 'આ સાચવેલો ફિલ્ટર લાગુ કરી શકાતો નથી.',
            too_complex: 'આ ફિલ્ટર નિકાસ માટે ખૂબ જટિલ છે.',
            invalid_references:
                'આ ફિલ્ટર આકૃતિમાં ખૂટતી વસ્તુઓનો સંદર્ભ આપે છે.',
        },
    };
}

function filterHr() {
    return {
        back: 'Natrag',
        mode: {
            none: 'Bez filtra',
            current: 'Trenutačni filtar',
            custom: 'Prilagođeni filtar',
            saved: 'Spremljeni filtar',
        },
        trigger: {
            none: 'Filtar izvoza',
            current: 'Trenutačni filtar uređivača',
            custom: 'Prilagođeni filtar izvoza',
            saved: 'Spremljeni filtar: {{name}}',
            saved_missing: 'Spremljeni filtar nije dostupan',
        },
        custom: { use_draft: 'Upotrijebi ovaj prilagođeni filtar' },
        saved: {
            search_placeholder: 'Pretraži filtre…',
            search_aria: 'Pretraži spremljene filtre',
            empty: 'Još nema spremljenih filtara.',
            invalid: 'Ovaj spremljeni filtar nije valjan za ovaj dijagram.',
        },
        block: {
            custom_inactive:
                'Dodajte potpuni uvjet ili odaberite drugi način filtriranja.',
            current_inactive:
                'Filtar uređivača je prazan. Odaberite drugi filtar izvoza.',
            saved_missing: 'Ovaj spremljeni filtar više nije dostupan.',
            saved_invalid: 'Ovaj spremljeni filtar se ne može primijeniti.',
            too_complex: 'Ovaj filtar je previše složen za izvoz.',
            invalid_references:
                'Ovaj filtar upućuje na nedostajuće stavke dijagrama.',
        },
    };
}

function filterId() {
    return {
        back: 'Kembali',
        mode: {
            none: 'Tanpa filter',
            current: 'Filter saat ini',
            custom: 'Filter kustom',
            saved: 'Filter tersimpan',
        },
        trigger: {
            none: 'Filter ekspor',
            current: 'Filter editor saat ini',
            custom: 'Filter ekspor kustom',
            saved: 'Filter tersimpan: {{name}}',
            saved_missing: 'Filter tersimpan tidak tersedia',
        },
        custom: { use_draft: 'Gunakan filter kustom ini' },
        saved: {
            search_placeholder: 'Cari filter…',
            search_aria: 'Cari filter tersimpan',
            empty: 'Belum ada filter tersimpan.',
            invalid: 'Filter tersimpan ini tidak valid untuk diagram ini.',
        },
        block: {
            custom_inactive:
                'Tambahkan kondisi lengkap atau pilih mode filter lain.',
            current_inactive: 'Filter editor kosong. Pilih filter ekspor lain.',
            saved_missing: 'Filter tersimpan ini tidak lagi tersedia.',
            saved_invalid: 'Filter tersimpan ini tidak dapat diterapkan.',
            too_complex: 'Filter ini terlalu kompleks untuk diekspor.',
            invalid_references: 'Filter ini merujuk item diagram yang hilang.',
        },
    };
}

function filterMr() {
    return {
        back: 'मागे',
        mode: {
            none: 'फिल्टर नाही',
            current: 'सध्याचा फिल्टर',
            custom: 'सानुकूल फिल्टर',
            saved: 'जतन केलेला फिल्टर',
        },
        trigger: {
            none: 'निर्यात फिल्टर',
            current: 'संपादकाचा सध्याचा फिल्टर',
            custom: 'सानुकूल निर्यात फिल्टर',
            saved: 'जतन केलेला फिल्टर: {{name}}',
            saved_missing: 'जतन केलेला फिल्टर उपलब्ध नाही',
        },
        custom: { use_draft: 'हा सानुकूल फिल्टर वापरा' },
        saved: {
            search_placeholder: 'फिल्टर शोधा…',
            search_aria: 'जतन केलेले फिल्टर शोधा',
            empty: 'अद्याप जतन केलेले फिल्टर नाहीत.',
            invalid: 'हा जतन केलेला फिल्टर या आकृतीसाठी अवैध आहे.',
        },
        block: {
            custom_inactive: 'पूर्ण अट जोडा किंवा दुसरी फिल्टर पद्धत निवडा.',
            current_inactive:
                'संपादक फिल्टर रिक्त आहे. दुसरा निर्यात फिल्टर निवडा.',
            saved_missing: 'हा जतन केलेला फिल्टर आता उपलब्ध नाही.',
            saved_invalid: 'हा जतन केलेला फिल्टर लागू करता येत नाही.',
            too_complex: 'हा फिल्टर निर्यातीसाठी खूप जटिल आहे.',
            invalid_references: 'हा फिल्टर आकृतीतील गहाळ घटकांचा संदर्भ देतो.',
        },
    };
}

function filterNe() {
    return {
        back: 'पछाड्त',
        mode: {
            none: 'कुनै फिल्टर छैन',
            current: 'हालको फिल्टर',
            custom: 'अनुकूलन फिल्टर',
            saved: 'सुरक्षित फिल्टर',
        },
        trigger: {
            none: 'निर्यात फिल्टर',
            current: 'सम्पादकको हालको फिल्टर',
            custom: 'अनुकूलन निर्यात फिल्टर',
            saved: 'सुरक्षित फिल्टर: {{name}}',
            saved_missing: 'सुरक्षित फिल्टर उपलब्ध छैन',
        },
        custom: { use_draft: 'यो अनुकूलन फिल्टर प्रयोग गर्नुहोस्' },
        saved: {
            search_placeholder: 'फिल्टर खोज्नुहोस्…',
            search_aria: 'सुरक्षित फिल्टर खोज्नुहोस्',
            empty: 'अहिलेसम्म कुनै सुरक्षित फिल्टर छैन।',
            invalid: 'यो सुरक्षित फिल्टर यो डायग्रामका लागि अमान्य छ।',
        },
        block: {
            custom_inactive:
                'पूरा सर्त थप्नुहोस् वा अर्को फिल्टर मोड छान्नुहोस्।',
            current_inactive:
                'सम्पादक फिल्टर खाली छ। अर्को निर्यात फिल्टर छान्नुहोस्।',
            saved_missing: 'यो सुरक्षित फिल्टर अब उपलब्ध छैन।',
            saved_invalid: 'यो सुरक्षित फिल्टर लागू गर्न सकिँदैन।',
            too_complex: 'यो फिल्टर निर्यातका लागि धेरै जटिल छ।',
            invalid_references:
                'यो फिल्टरले डायग्राममा हराएका वस्तुहरू सूचित गर्छ।',
        },
    };
}

function filterRu() {
    return {
        back: 'Назад',
        mode: {
            none: 'Без фильтра',
            current: 'Текущий фильтр',
            custom: 'Пользовательский фильтр',
            saved: 'Сохранённый фильтр',
        },
        trigger: {
            none: 'Фильтр экспорта',
            current: 'Текущий фильтр редактора',
            custom: 'Пользовательский фильтр экспорта',
            saved: 'Сохранённый фильтр: {{name}}',
            saved_missing: 'Сохранённый фильтр недоступен',
        },
        custom: { use_draft: 'Использовать этот фильтр' },
        saved: {
            search_placeholder: 'Поиск фильтров…',
            search_aria: 'Поиск сохранённых фильтров',
            empty: 'Сохранённых фильтров пока нет.',
            invalid:
                'Этот сохранённый фильтр недействителен для этой диаграммы.',
        },
        block: {
            custom_inactive:
                'Добавьте полное условие или выберите другой режим фильтра.',
            current_inactive:
                'Фильтр редактора пуст. Выберите другой фильтр экспорта.',
            saved_missing: 'Этот сохранённый фильтр больше недоступен.',
            saved_invalid: 'Этот сохранённый фильтр нельзя применить.',
            too_complex: 'Этот фильтр слишком сложен для экспорта.',
            invalid_references:
                'Этот фильтр ссылается на отсутствующие элементы диаграммы.',
        },
    };
}

function filterTe() {
    return {
        back: 'వెనక్కి',
        mode: {
            none: 'ఫిల్టర్ లేదు',
            current: 'ప్రస్తుత ఫిల్టర్',
            custom: 'అనుకూల ఫిల్టర్',
            saved: 'సేవ్ చేసిన ఫిల్టర్',
        },
        trigger: {
            none: 'ఎగుమతి ఫిల్టర్',
            current: 'ఎడిటర్ ప్రస్తుత ఫిల్టర్',
            custom: 'అనుకూల ఎగుమతి ఫిల్టర్',
            saved: 'సేవ్ చేసిన ఫిల్టర్: {{name}}',
            saved_missing: 'సేవ్ చేసిన ఫిల్టర్ అందుబాటులో లేదు',
        },
        custom: { use_draft: 'ఈ అనుకూల ఫిల్టర్‌ను ఉపయోగించండి' },
        saved: {
            search_placeholder: 'ఫిల్టర్‌లు వెతకండి…',
            search_aria: 'సేవ్ చేసిన ఫిల్టర్‌లు వెతకండి',
            empty: 'ఇంకా సేవ్ చేసిన ఫిల్టర్‌లు లేవు.',
            invalid: 'ఈ సేవ్ చేసిన ఫిల్టర్ ఈ డయాగ్రామ్‌కు చెల్లదు.',
        },
        block: {
            custom_inactive:
                'పూర్తి షరతును జోడించండి లేదా మరొక ఫిల్టర్ మోడ్‌ను ఎంచుకోండి.',
            current_inactive:
                'ఎడిటర్ ఫిల్టర్ ఖాళీగా ఉంది. మరొక ఎగుమతి ఫిల్టర్‌ను ఎంచుకోండి.',
            saved_missing: 'ఈ సేవ్ చేసిన ఫిల్టర్ ఇక అందుబాటులో లేదు.',
            saved_invalid: 'ఈ సేవ్ చేసిన ఫిల్టర్‌ను వర్తింపజేయలేము.',
            too_complex: 'ఈ ఫిల్టర్ ఎగుమతికి చాలా సంక్లిష్టంగా ఉంది.',
            invalid_references:
                'ఈ ఫిల్టర్ డయాగ్రామ్‌లో లేని అంశాలను సూచిస్తుంది.',
        },
    };
}

function filterTr() {
    return {
        back: 'Geri',
        mode: {
            none: 'Filtre yok',
            current: 'Geçerli filtre',
            custom: 'Özel filtre',
            saved: 'Kayıtlı filtre',
        },
        trigger: {
            none: 'Dışa aktarma filtresi',
            current: 'Düzenleyici geçerli filtresi',
            custom: 'Özel dışa aktarma filtresi',
            saved: 'Kayıtlı filtre: {{name}}',
            saved_missing: 'Kayıtlı filtre kullanılamıyor',
        },
        custom: { use_draft: 'Bu özel filtreyi kullan' },
        saved: {
            search_placeholder: 'Filtre ara…',
            search_aria: 'Kayıtlı filtreleri ara',
            empty: 'Henüz kayıtlı filtre yok.',
            invalid: 'Bu kayıtlı filtre bu diyagram için geçersiz.',
        },
        block: {
            custom_inactive:
                'Tam bir koşul ekleyin veya başka bir filtre modu seçin.',
            current_inactive:
                'Düzenleyici filtresi boş. Başka bir dışa aktarma filtresi seçin.',
            saved_missing: 'Bu kayıtlı filtre artık kullanılamıyor.',
            saved_invalid: 'Bu kayıtlı filtre uygulanamıyor.',
            too_complex: 'Bu filtre dışa aktarma için fazla karmaşık.',
            invalid_references:
                'Bu filtre diyagramda eksik öğelere başvuruyor.',
        },
    };
}

function filterUk() {
    return {
        back: 'Назад',
        mode: {
            none: 'Без фільтра',
            current: 'Поточний фільтр',
            custom: 'Власний фільтр',
            saved: 'Збережений фільтр',
        },
        trigger: {
            none: 'Фільтр експорту',
            current: 'Поточний фільтр редактора',
            custom: 'Власний фільтр експорту',
            saved: 'Збережений фільтр: {{name}}',
            saved_missing: 'Збережений фільтр недоступний',
        },
        custom: { use_draft: 'Використати цей власний фільтр' },
        saved: {
            search_placeholder: 'Пошук фільтрів…',
            search_aria: 'Пошук збережених фільтрів',
            empty: 'Збережених фільтрів ще немає.',
            invalid: 'Цей збережений фільтр недійсний для цієї діаграми.',
        },
        block: {
            custom_inactive:
                'Додайте повну умову або виберіть інший режим фільтра.',
            current_inactive:
                'Фільтр редактора порожній. Виберіть інший фільтр експорту.',
            saved_missing: 'Цей збережений фільтр більше недоступний.',
            saved_invalid: 'Цей збережений фільтр не можна застосувати.',
            too_complex: 'Цей фільтр занадто складний для експорту.',
            invalid_references:
                'Цей фільтр посилається на відсутні елементи діаграми.',
        },
    };
}

function filterVi() {
    return {
        back: 'Quay lại',
        mode: {
            none: 'Không lọc',
            current: 'Bộ lọc hiện tại',
            custom: 'Bộ lọc tùy chỉnh',
            saved: 'Bộ lọc đã lưu',
        },
        trigger: {
            none: 'Bộ lọc xuất',
            current: 'Bộ lọc hiện tại của trình soạn',
            custom: 'Bộ lọc xuất tùy chỉnh',
            saved: 'Bộ lọc đã lưu: {{name}}',
            saved_missing: 'Bộ lọc đã lưu không khả dụng',
        },
        custom: { use_draft: 'Dùng bộ lọc tùy chỉnh này' },
        saved: {
            search_placeholder: 'Tìm bộ lọc…',
            search_aria: 'Tìm bộ lọc đã lưu',
            empty: 'Chưa có bộ lọc đã lưu.',
            invalid: 'Bộ lọc đã lưu này không hợp lệ cho sơ đồ này.',
        },
        block: {
            custom_inactive: 'Thêm điều kiện đầy đủ hoặc chọn chế độ lọc khác.',
            current_inactive: 'Bộ lọc trình soạn trống. Chọn bộ lọc xuất khác.',
            saved_missing: 'Bộ lọc đã lưu này không còn khả dụng.',
            saved_invalid: 'Không thể áp dụng bộ lọc đã lưu này.',
            too_complex: 'Bộ lọc này quá phức tạp để xuất.',
            invalid_references:
                'Bộ lọc này tham chiếu các mục thiếu trong sơ đồ.',
        },
    };
}

function omissionBn() {
    return omissionFromTemplate('bn', {
        warning_one: 'এই রপ্তানি থেকে ১টি CHECK সীমাবদ্ধতা বাদ দেওয়া হয়েছে',
        warning_other:
            'এই রপ্তানি থেকে {{count}}টি CHECK সীমাবদ্ধতা বাদ দেওয়া হয়েছে',
        title_one: '১টি CHECK সীমাবদ্ধতা বাদ দেওয়া হয়েছে',
        title_other: '{{count}}টি CHECK সীমাবদ্ধতা বাদ দেওয়া হয়েছে',
        excluded_one:
            'এই সীমাবদ্ধতাটি ফিল্টার দ্বারা বাদ দেওয়া একটি ক্ষেত্র ব্যবহার করে।',
        excluded_other:
            'এই সীমাবদ্ধতাগুলো ফিল্টার দ্বারা বাদ দেওয়া ক্ষেত্র ব্যবহার করে।',
        show_details: 'বিস্তারিত দেখতে ক্লিক করুন।',
        close_aria: 'CHECK বাদ দেওয়ার বিবরণ বন্ধ করুন',
        excluded_field: 'ফিল্টার দ্বারা বাদ দেওয়া ক্ষেত্র: {{field}}',
        excluded_fields: 'ফিল্টার দ্বারা বাদ দেওয়া ক্ষেত্র: {{fields}}',
        popover_title_one: 'বাদ দেওয়া CHECK সীমাবদ্ধতা ({{count}})',
        popover_title_other: 'বাদ দেওয়া CHECK সীমাবদ্ধতা ({{count}})',
    });
}

function omissionGu() {
    return omissionFromTemplate('gu', {
        warning_one: 'આ નિકાસમાંથી 1 CHECK બંધન બાકાત રાખવામાં આવ્યું',
        warning_other:
            'આ નિકાસમાંથી {{count}} CHECK બંધનો બાકાત રાખવામાં આવ્યા',
        title_one: '1 CHECK બંધન બાકાત રાખવામાં આવ્યું',
        title_other: '{{count}} CHECK બંધનો બાકાત રાખવામાં આવ્યા',
        excluded_one:
            'આ બંધન ફિલ્ટર દ્વારા બાકાત રાખેલ ક્ષેત્રનો ઉપયોગ કરે છે.',
        excluded_other:
            'આ બંધનો ફિલ્ટર દ્વારા બાકાત રાખેલા ક્ષેત્રોનો ઉપયોગ કરે છે.',
        show_details: 'વિગતો માટે ક્લિક કરો.',
        close_aria: 'CHECK બાકાત વિગતો બંધ કરો',
        excluded_field: 'ફિલ્ટર દ્વારા બાકાત ક્ષેત્ર: {{field}}',
        excluded_fields: 'ફિલ્ટર દ્વારા બાકાત ક્ષેત્રો: {{fields}}',
        popover_title_one: 'બાકાત CHECK બંધન ({{count}})',
        popover_title_other: 'બાકાત CHECK બંધનો ({{count}})',
    });
}

function omissionHi() {
    return omissionFromTemplate('hi', {
        warning_one: 'इस निर्यात से 1 CHECK बाध्यता बाहर रखी गई',
        warning_other: 'इस निर्यात से {{count}} CHECK बाध्यताएँ बाहर रखी गईं',
        title_one: '1 CHECK बाध्यता बाहर रखी गई',
        title_other: '{{count}} CHECK बाध्यताएँ बाहर रखी गईं',
        excluded_one:
            'यह बाध्यता फ़िल्टर द्वारा बाहर रखे गए क्षेत्र का उपयोग करती है।',
        excluded_other:
            'ये बाध्यताएँ फ़िल्टर द्वारा बाहर रखे गए क्षेत्रों का उपयोग करती हैं।',
        show_details: 'विवरण के लिए क्लिक करें।',
        close_aria: 'CHECK बहिष्करण विवरण बंद करें',
        excluded_field: 'फ़िल्टर द्वारा बाहर रखा गया क्षेत्र: {{field}}',
        excluded_fields: 'फ़िल्टर द्वारा बाहर रखे गए क्षेत्र: {{fields}}',
        popover_title_one: 'बाहर रखी गई CHECK बाध्यता ({{count}})',
        popover_title_other: 'बाहर रखी गई CHECK बाध्यताएँ ({{count}})',
    });
}

function omissionHr() {
    return omissionFromTemplate('hr', {
        warning_one: '1 CHECK ograničenje isključeno iz ovog izvoza',
        warning_other: '{{count}} CHECK ograničenja isključena iz ovog izvoza',
        title_one: '1 CHECK ograničenje isključeno',
        title_other: '{{count}} CHECK ograničenja isključena',
        excluded_one: 'Ovo ograničenje koristi polje isključeno filtrom.',
        excluded_other: 'Ova ograničenja koriste polja isključena filtrom.',
        show_details: 'Kliknite za detalje.',
        close_aria: 'Zatvori detalje isključenja CHECK-a',
        excluded_field: 'Polje isključeno filtrom: {{field}}',
        excluded_fields: 'Polja isključena filtrom: {{fields}}',
        popover_title_one: 'Isključeno CHECK ograničenje ({{count}})',
        popover_title_other: 'Isključena CHECK ograničenja ({{count}})',
    });
}

function omissionId() {
    return omissionFromTemplate('id_ID', {
        warning_one: '1 batasan CHECK dikecualikan dari ekspor ini',
        warning_other: '{{count}} batasan CHECK dikecualikan dari ekspor ini',
        title_one: '1 batasan CHECK dikecualikan',
        title_other: '{{count}} batasan CHECK dikecualikan',
        excluded_one:
            'Batasan ini memakai kolom yang dikecualikan oleh filter.',
        excluded_other:
            'Batasan ini memakai kolom yang dikecualikan oleh filter.',
        show_details: 'Klik untuk detail.',
        close_aria: 'Tutup detail pengecualian CHECK',
        excluded_field: 'Kolom dikecualikan filter: {{field}}',
        excluded_fields: 'Kolom dikecualikan filter: {{fields}}',
        popover_title_one: 'Batasan CHECK dikecualikan ({{count}})',
        popover_title_other: 'Batasan CHECK dikecualikan ({{count}})',
    });
}

function omissionJa() {
    return omissionFromTemplate('ja', {
        warning_one: 'このエクスポートから除外された CHECK 制約が 1 件あります',
        warning_other:
            'このエクスポートから除外された CHECK 制約が {{count}} 件あります',
        title_one: '除外された CHECK 制約が 1 件',
        title_other: '除外された CHECK 制約が {{count}} 件',
        excluded_one:
            'この制約は、フィルターで除外されたフィールドを使用しています。',
        excluded_other:
            'これらの制約は、フィルターで除外されたフィールドを使用しています。',
        show_details: 'クリックして詳細を表示',
        close_aria: 'CHECK 除外の詳細を閉じる',
        excluded_field: 'フィルターで除外されたフィールド: {{field}}',
        excluded_fields: 'フィルターで除外されたフィールド: {{fields}}',
        popover_title_one: '除外された CHECK 制約 ({{count}})',
        popover_title_other: '除外された CHECK 制約 ({{count}})',
    });
}

function omissionKo() {
    return omissionFromTemplate('ko_KR', {
        warning_one: '이 내보내기에서 제외된 CHECK 제약이 1개 있습니다',
        warning_other:
            '이 내보내기에서 제외된 CHECK 제약이 {{count}}개 있습니다',
        title_one: '제외된 CHECK 제약 1개',
        title_other: '제외된 CHECK 제약 {{count}}개',
        excluded_one: '이 제약은 필터로 제외된 필드를 사용합니다.',
        excluded_other: '이 제약들은 필터로 제외된 필드를 사용합니다.',
        show_details: '자세히 보려면 클릭하세요.',
        close_aria: 'CHECK 제외 세부 정보 닫기',
        excluded_field: '필터로 제외된 필드: {{field}}',
        excluded_fields: '필터로 제외된 필드: {{fields}}',
        popover_title_one: '제외된 CHECK 제약 ({{count}})',
        popover_title_other: '제외된 CHECK 제약 ({{count}})',
    });
}

function omissionMr() {
    return omissionFromTemplate('mr', {
        warning_one: 'या निर्यातातून 1 CHECK मर्यादा वगळली',
        warning_other: 'या निर्यातातून {{count}} CHECK मर्यादा वगळल्या',
        title_one: '1 CHECK मर्यादा वगळली',
        title_other: '{{count}} CHECK मर्यादा वगळल्या',
        excluded_one: 'ही मर्यादा फिल्टरने वगळलेल्या फील्डचा वापर करते.',
        excluded_other: 'या मर्यादा फिल्टरने वगळलेल्या फील्डचा वापर करतात.',
        show_details: 'तपशीलासाठी क्लिक करा.',
        close_aria: 'CHECK वगळण्याचे तपशील बंद करा',
        excluded_field: 'फिल्टरने वगळलेले फील्ड: {{field}}',
        excluded_fields: 'फिल्टरने वगळलेली फील्डे: {{fields}}',
        popover_title_one: 'वगळलेली CHECK मर्यादा ({{count}})',
        popover_title_other: 'वगळलेल्या CHECK मर्यादा ({{count}})',
    });
}

function omissionNe() {
    return omissionFromTemplate('ne', {
        warning_one: 'यो निर्यातबाट १ CHECK बाध्यता बाहिर राखियो',
        warning_other: 'यो निर्यातबाट {{count}} CHECK बाध्यताहरू बाहिर राखिए',
        title_one: '१ CHECK बाध्यता बाहिर राखियो',
        title_other: '{{count}} CHECK बाध्यताहरू बाहिर राखिए',
        excluded_one: 'यो बाध्यताले फिल्टरले बाहिर राखेको क्षेत्र प्रयोग गर्छ।',
        excluded_other:
            'यी बाध्यताहरूले फिल्टरले बाहिर राखेका क्षेत्रहरू प्रयोग गर्छन्।',
        show_details: 'विवरणका लागि क्लिक गर्नुहोस्।',
        close_aria: 'CHECK बहिष्करण विवरण बन्द गर्नुहोस्',
        excluded_field: 'फिल्टरले बाहिर राखेको क्षेत्र: {{field}}',
        excluded_fields: 'फिल्टरले बाहिर राखेका क्षेत्रहरू: {{fields}}',
        popover_title_one: 'बाहिर राखिएको CHECK बाध्यता ({{count}})',
        popover_title_other: 'बाहिर राखिएका CHECK बाध्यताहरू ({{count}})',
    });
}

function omissionPt() {
    return omissionFromTemplate('pt_BR', {
        warning_one: '1 restrição CHECK excluída desta exportação',
        warning_other: '{{count}} restrições CHECK excluídas desta exportação',
        title_one: '1 restrição CHECK excluída',
        title_other: '{{count}} restrições CHECK excluídas',
        excluded_one: 'Esta restrição usa um campo excluído pelo filtro.',
        excluded_other: 'Estas restrições usam campos excluídos pelo filtro.',
        show_details: 'Clique para ver detalhes.',
        close_aria: 'Fechar detalhes de omissões CHECK',
        excluded_field: 'Campo excluído pelo filtro: {{field}}',
        excluded_fields: 'Campos excluídos pelo filtro: {{fields}}',
        popover_title_one: 'Restrição CHECK excluída ({{count}})',
        popover_title_other: 'Restrições CHECK excluídas ({{count}})',
    });
}

function omissionRu() {
    return omissionFromTemplate('ru', {
        warning_one: '1 ограничение CHECK исключено из этого экспорта',
        warning_other:
            '{{count}} ограничений CHECK исключено из этого экспорта',
        title_one: '1 ограничение CHECK исключено',
        title_other: '{{count}} ограничений CHECK исключено',
        excluded_one: 'Это ограничение использует поле, исключённое фильтром.',
        excluded_other:
            'Эти ограничения используют поля, исключённые фильтром.',
        show_details: 'Нажмите для подробностей.',
        close_aria: 'Закрыть сведения об исключённых CHECK',
        excluded_field: 'Поле, исключённое фильтром: {{field}}',
        excluded_fields: 'Поля, исключённые фильтром: {{fields}}',
        popover_title_one: 'Исключённое ограничение CHECK ({{count}})',
        popover_title_other: 'Исключённые ограничения CHECK ({{count}})',
    });
}

function omissionTe() {
    return omissionFromTemplate('te', {
        warning_one: 'ఈ ఎగుమతి నుండి 1 CHECK నియమం తొలగించబడింది',
        warning_other: 'ఈ ఎగుమతి నుండి {{count}} CHECK నియమాలు తొలగించబడ్డాయి',
        title_one: '1 CHECK నియమం తొలగించబడింది',
        title_other: '{{count}} CHECK నియమాలు తొలగించబడ్డాయి',
        excluded_one: 'ఈ నియమం ఫిల్టర్ తొలగించిన ఫీల్డ్‌ను ఉపయోగిస్తుంది.',
        excluded_other: 'ఈ నియమాలు ఫిల్టర్ తొలగించిన ఫీల్డ్‌లను ఉపయోగిస్తాయి.',
        show_details: 'వివరాల కోసం క్లిక్ చేయండి.',
        close_aria: 'CHECK తొలగింపు వివరాలను మూసివేయండి',
        excluded_field: 'ఫిల్టర్ తొలగించిన ఫీల్డ్: {{field}}',
        excluded_fields: 'ఫిల్టర్ తొలగించిన ఫీల్డ్‌లు: {{fields}}',
        popover_title_one: 'తొలగించబడిన CHECK నియమం ({{count}})',
        popover_title_other: 'తొలగించబడిన CHECK నియమాలు ({{count}})',
    });
}

function omissionTr() {
    return omissionFromTemplate('tr', {
        warning_one: 'Bu dışa aktarmadan 1 CHECK kısıtı hariç tutuldu',
        warning_other:
            'Bu dışa aktarmadan {{count}} CHECK kısıtı hariç tutuldu',
        title_one: '1 CHECK kısıtı hariç tutuldu',
        title_other: '{{count}} CHECK kısıtı hariç tutuldu',
        excluded_one:
            'Bu kısıt, filtre tarafından hariç tutulan bir alan kullanıyor.',
        excluded_other:
            'Bu kısıtlar, filtre tarafından hariç tutulan alanlar kullanıyor.',
        show_details: 'Ayrıntılar için tıklayın.',
        close_aria: 'CHECK hariç tutma ayrıntılarını kapat',
        excluded_field: 'Filtre tarafından hariç tutulan alan: {{field}}',
        excluded_fields: 'Filtre tarafından hariç tutulan alanlar: {{fields}}',
        popover_title_one: 'Hariç tutulan CHECK kısıtı ({{count}})',
        popover_title_other: 'Hariç tutulan CHECK kısıtları ({{count}})',
    });
}

function omissionUk() {
    return omissionFromTemplate('uk', {
        warning_one: '1 обмеження CHECK виключено з цього експорту',
        warning_other: '{{count}} обмежень CHECK виключено з цього експорту',
        title_one: '1 обмеження CHECK виключено',
        title_other: '{{count}} обмежень CHECK виключено',
        excluded_one: 'Це обмеження використовує поле, виключене фільтром.',
        excluded_other: 'Ці обмеження використовують поля, виключені фільтром.',
        show_details: 'Натисніть, щоб переглянути деталі.',
        close_aria: 'Закрити деталі виключень CHECK',
        excluded_field: 'Поле, виключене фільтром: {{field}}',
        excluded_fields: 'Поля, виключені фільтром: {{fields}}',
        popover_title_one: 'Виключене обмеження CHECK ({{count}})',
        popover_title_other: 'Виключені обмеження CHECK ({{count}})',
    });
}

function omissionVi() {
    return omissionFromTemplate('vi', {
        warning_one: '1 ràng buộc CHECK bị loại khỏi lần xuất này',
        warning_other: '{{count}} ràng buộc CHECK bị loại khỏi lần xuất này',
        title_one: '1 ràng buộc CHECK bị loại',
        title_other: '{{count}} ràng buộc CHECK bị loại',
        excluded_one: 'Ràng buộc này dùng một trường bị bộ lọc loại.',
        excluded_other: 'Các ràng buộc này dùng các trường bị bộ lọc loại.',
        show_details: 'Nhấp để xem chi tiết.',
        close_aria: 'Đóng chi tiết loại trừ CHECK',
        excluded_field: 'Trường bị bộ lọc loại: {{field}}',
        excluded_fields: 'Các trường bị bộ lọc loại: {{fields}}',
        popover_title_one: 'Ràng buộc CHECK bị loại ({{count}})',
        popover_title_other: 'Các ràng buộc CHECK bị loại ({{count}})',
    });
}

function omissionFromTemplate(locale, t) {
    const e = OMISSION_EXTRAS[locale] ?? {};
    const m = { ...e, ...t };
    return {
        warning: {
            trigger_aria_one: m.warning_one,
            trigger_aria_other: m.warning_other,
        },
        tooltip: {
            title_one: m.title_one,
            title_other: m.title_other,
            excluded_field_one: m.excluded_one,
            excluded_field_other: m.excluded_other,
            unverified_one: m.unverified_one,
            unverified_other: m.unverified_other,
            invalid_expression_one: m.invalid_one,
            invalid_expression_other: m.invalid_other,
            local_policy: m.local_policy,
            service_unavailable: m.service_unavailable,
            unsupported_dialect: m.unsupported_dialect,
            resource_limit: m.resource_limit,
            show_details: m.show_details,
        },
        popover: {
            title_one: m.popover_title_one,
            title_other: m.popover_title_other,
            close_aria: m.close_aria,
        },
        detail: {
            excluded_field_one: m.excluded_field,
            excluded_fields_other: m.excluded_fields,
            excluded_field_unknown: m.excluded_unknown,
            unverified: m.unverified_detail,
            invalid_expression: m.invalid_detail,
            unsupported_dialect: m.unsupported_dialect,
            analysis_unavailable: m.analysis_unavailable,
            resource_limit: m.resource_limit_detail,
        },
    };
}
