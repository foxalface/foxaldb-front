/**
 * Shared CHECK omission tooltip/detail strings per locale (EXPORT-FILTERS4.2.4.1).
 * Primary keys are merged into omissionFromTemplate() calls.
 */
export const OMISSION_EXTRAS = {
    bn: {
        unverified_one:
            'এই সীমাবদ্ধতায় ব্যবহৃত ক্ষেত্রগুলো নিশ্চিতভাবে চিহ্নিত করা যায়নি।',
        unverified_other:
            'এই সীমাবদ্ধতাগুলোতে ব্যবহৃত ক্ষেত্রগুলো নিশ্চিতভাবে চিহ্নিত করা যায়নি।',
        invalid_one: 'এই সীমাবদ্ধতা যাচাই করা যায়নি।',
        invalid_other: 'এই সীমাবদ্ধতাগুলো যাচাই করা যায়নি।',
        local_policy:
            'আংশিক টেবিল রপ্তানিতে স্থানীয় ডায়াগ্রামের জন্য CHECK বিশ্লেষণ উপলব্ধ নয়।',
        service_unavailable:
            'বিশ্লেষণ পরিষেবা সাময়িকভাবে অনুপলব্ধ। অযাচাইকৃত সীমাবদ্ধতা সতর্কতার সাথে বাদ দেওয়া হয়েছে।',
        unsupported_dialect:
            'এই ডাটাবেস উপভাষার জন্য CHECK বিশ্লেষণ সমর্থিত নয়।',
        resource_limit:
            'ডায়াগ্রামটি বিশ্লেষণের জন্য খুব বড়। অযাচাইকৃত সীমাবদ্ধতা বাদ দেওয়া হয়েছে।',
        excluded_unknown:
            'এই সীমাবদ্ধতা ফিল্টার দ্বারা বাদ দেওয়া ক্ষেত্র ব্যবহার করে।',
        unverified_detail: 'এই সীমাবদ্ধতার নির্ভরতা নির্ধারণ করা যায়নি।',
        invalid_detail: 'এই সীমাবদ্ধতা যাচাই করা যায়নি।',
        analysis_unavailable:
            'এই রপ্তানির জন্য এই সীমাবদ্ধতা যাচাই করা যায়নি।',
        resource_limit_detail:
            'ডায়াগ্রাম বিশ্লেষণ সীমা অতিক্রম করায় এই সীমাবদ্ধতা বিশ্লেষণ করা যায়নি।',
    },
    gu: {
        unverified_one:
            'આ બંધનમાં ઉપયોગમાં લેવાયેલા ક્ષેત્રો નિશ્ચિતપણે ઓળખી શકાયા નહીં.',
        unverified_other:
            'આ બંધનોમાં ઉપયોગમાં લેવાયેલા ક્ષેત્રો નિશ્ચિતપણે ઓળખી શકાયા નહીં.',
        invalid_one: 'આ બંધનની માન્યતા તપાસી શકાઈ નહીં.',
        invalid_other: 'આ બંધનોની માન્યતા તપાસી શકાઈ નહીં.',
        local_policy:
            'આંશિક ટેબલ નિકાસ માટે સ્થાનિક આકૃતિઓ પર CHECK વિશ્લેષણ ઉપલબ્ધ નથી.',
        service_unavailable:
            'વિશ્લેષણ સેવા અસ્થાયી રૂપે અનુપલબ્ધ છે. ચકાસાયેલ ન હોય તેવા બંધનો સાવચેતીથી બાકાત રાખવામાં આવ્યા.',
        unsupported_dialect: 'આ ડેટાબેસ બોલી માટે CHECK વિશ્લેષણ સમર્થિત નથી.',
        resource_limit:
            'આકૃતિ વિશ્લેષણ માટે ખૂબ મોટી હતી. ચકાસાયેલ ન હોય તેવા બંધનો બાકાત રાખવામાં આવ્યા.',
        excluded_unknown:
            'આ બંધન ફિલ્ટર દ્વારા બાકાત રાખેલા ક્ષેત્રોનો ઉપયોગ કરે છે.',
        unverified_detail: 'આ બંધનની નિર્ભરતાઓ નક્કી કરી શકાઈ નહીં.',
        invalid_detail: 'આ બંધનની માન્યતા તપાસી શકાઈ નહીં.',
        analysis_unavailable: 'આ નિકાસ માટે આ બંધનની ચકાસણી થઈ શકી નહીં.',
        resource_limit_detail:
            'આકૃતિએ વિશ્લેષણ મર્યાદા ઓળંગી હોવાથી આ બંધનનું વિશ્લેષણ થઈ શક્યું નહીં.',
    },
    hi: {
        unverified_one:
            'इस बाध्यता में उपयोग किए गए क्षेत्रों की निश्चित पहचान नहीं हो सकी।',
        unverified_other:
            'इन बाध्यताओं में उपयोग किए गए क्षेत्रों की निश्चित पहचान नहीं हो सकी।',
        invalid_one: 'इस बाध्यता को मान्य नहीं किया जा सका।',
        invalid_other: 'इन बाध्यताओं को मान्य नहीं किया जा सका।',
        local_policy:
            'आंशिक तालिका निर्यात पर स्थानीय आरेखों के लिए CHECK विश्लेषण उपलब्ध नहीं है।',
        service_unavailable:
            'विश्लेषण सेवा अस्थायी रूप से अनुपलब्ध है। अप्रमाणित बाध्यताएँ सावधानी से बाहर रखी गईं।',
        unsupported_dialect:
            'इस डेटाबेस बोली के लिए CHECK विश्लेषण समर्थित नहीं है।',
        resource_limit:
            'आरेख विश्लेषण के लिए बहुत बड़ा था। अप्रमाणित बाध्यताएँ बाहर रखी गईं।',
        excluded_unknown:
            'यह बाध्यता फ़िल्टर द्वारा बाहर रखे गए क्षेत्रों का उपयोग करती है।',
        unverified_detail: 'इस बाध्यता की निर्भरताएँ निर्धारित नहीं हो सकीं।',
        invalid_detail: 'इस बाध्यता को मान्य नहीं किया जा सका।',
        analysis_unavailable:
            'इस निर्यात के लिए इस बाध्यता की पुष्टि नहीं हो सकी।',
        resource_limit_detail:
            'आरेख ने विश्लेषण सीमा पार करने के कारण इस बाध्यता का विश्लेषण नहीं हो सका।',
    },
    hr: {
        unverified_one:
            'Polja koja koristi ovo ograničenje nisu se mogla pouzdano utvrditi.',
        unverified_other:
            'Polja koja koriste ova ograničenja nisu se mogla pouzdano utvrditi.',
        invalid_one: 'Ovo ograničenje nije bilo moguće provjeriti.',
        invalid_other: 'Ova ograničenja nije bilo moguće provjeriti.',
        local_policy:
            'CHECK analiza nije dostupna za lokalne dijagrame pri djelomičnom izvozu tablica.',
        service_unavailable:
            'Usluga analize privremeno nije dostupna. Neprovjerena ograničenja su izostavljena iz predostrožnosti.',
        unsupported_dialect:
            'CHECK analiza nije podržana za ovaj SQL dijalekt.',
        resource_limit:
            'Dijagram je bio prevelik za analizu. Neprovjerena ograničenja su izostavljena.',
        excluded_unknown: 'Ovo ograničenje koristi polja isključena filtrom.',
        unverified_detail: 'Ovisnosti ovog ograničenja nisu se mogle utvrditi.',
        invalid_detail: 'Ovo ograničenje nije bilo moguće provjeriti.',
        analysis_unavailable:
            'Ovo ograničenje nije bilo moguće provjeriti za ovaj izvoz.',
        resource_limit_detail:
            'Ovo ograničenje nije bilo moguće analizirati jer je dijagram premašio granice analize.',
    },
    id_ID: {
        unverified_one:
            'Kolom yang dipakai batasan ini tidak dapat diidentifikasi dengan pasti.',
        unverified_other:
            'Kolom yang dipakai batasan-batasan ini tidak dapat diidentifikasi dengan pasti.',
        invalid_one: 'Batasan ini tidak dapat divalidasi.',
        invalid_other: 'Batasan-batasan ini tidak dapat divalidasi.',
        local_policy:
            'Analisis CHECK tidak tersedia untuk diagram lokal pada ekspor tabel sebagian.',
        service_unavailable:
            'Layanan analisis sementara tidak tersedia. Batasan yang belum diverifikasi dikecualikan sebagai langkah pencegahan.',
        unsupported_dialect:
            'Analisis CHECK tidak didukung untuk dialek basis data ini.',
        resource_limit:
            'Diagram terlalu besar untuk dianalisis. Batasan yang belum diverifikasi dikecualikan.',
        excluded_unknown:
            'Batasan ini memakai kolom yang dikecualikan oleh filter.',
        unverified_detail: 'Dependensi batasan ini tidak dapat ditentukan.',
        invalid_detail: 'Batasan ini tidak dapat divalidasi.',
        analysis_unavailable:
            'Batasan ini tidak dapat diverifikasi untuk ekspor ini.',
        resource_limit_detail:
            'Batasan ini tidak dapat dianalisis karena diagram melampaui batas analisis.',
    },
    ja: {
        unverified_one:
            'この制約で使用されるフィールドを確実に特定できませんでした。',
        unverified_other:
            'これらの制約で使用されるフィールドを確実に特定できませんでした。',
        invalid_one: 'この制約を検証できませんでした。',
        invalid_other: 'これらの制約を検証できませんでした。',
        local_policy:
            'ローカル図の一部テーブルエクスポートでは CHECK 分析を利用できません。',
        service_unavailable:
            '分析サービスは一時的に利用できません。未検証の制約は安全のため除外されました。',
        unsupported_dialect:
            'このデータベース方言では CHECK 分析はサポートされていません。',
        resource_limit:
            '図が大きすぎるため分析できませんでした。未検証の制約は除外されました。',
        excluded_unknown:
            'この制約は、フィルターで除外されたフィールドを使用しています。',
        unverified_detail: 'この制約の依存関係を特定できませんでした。',
        invalid_detail: 'この制約を検証できませんでした。',
        analysis_unavailable:
            'このエクスポートではこの制約を検証できませんでした。',
        resource_limit_detail:
            '図が分析上限を超えたため、この制約を分析できませんでした。',
    },
    ko_KR: {
        unverified_one:
            '이 제약에서 사용하는 필드를 확실히 식별할 수 없었습니다.',
        unverified_other:
            '이 제약들에서 사용하는 필드를 확실히 식별할 수 없었습니다.',
        invalid_one: '이 제약을 검증할 수 없었습니다.',
        invalid_other: '이 제약들을 검증할 수 없었습니다.',
        local_policy:
            '로컬 다이어그램의 부분 테이블 내보내기에서는 CHECK 분석을 사용할 수 없습니다.',
        service_unavailable:
            '분석 서비스를 일시적으로 사용할 수 없습니다. 검증되지 않은 제약은 안전을 위해 제외되었습니다.',
        unsupported_dialect:
            '이 데이터베이스 방언에서는 CHECK 분석이 지원되지 않습니다.',
        resource_limit:
            '다이어그램이 너무 커서 분석할 수 없었습니다. 검증되지 않은 제약이 제외되었습니다.',
        excluded_unknown: '이 제약은 필터로 제외된 필드를 사용합니다.',
        unverified_detail: '이 제약의 종속성을 확인할 수 없었습니다.',
        invalid_detail: '이 제약을 검증할 수 없었습니다.',
        analysis_unavailable: '이 내보내기에서 이 제약을 검증할 수 없었습니다.',
        resource_limit_detail:
            '다이어그램이 분석 한도를 초과하여 이 제약을 분석할 수 없었습니다.',
    },
    mr: {
        unverified_one:
            'या मर्यादेत वापरलेली फील्ड निश्चितपणे ओळखता आली नाहीत.',
        unverified_other:
            'या मर्यादांमध्ये वापरलेली फील्ड निश्चितपणे ओळखता आली नाहीत.',
        invalid_one: 'या मर्यादेची पडताळणी करता आली नाही.',
        invalid_other: 'या मर्यादांची पडताळणी करता आली नाही.',
        local_policy:
            'आंशिक टेबल निर्यातीवर स्थानिक आकृत्यांसाठी CHECK विश्लेषण उपलब्ध नाही.',
        service_unavailable:
            'विश्लेषण सेवा तात्पुरती अनुपलब्ध आहे. अप्रमाणित मर्यादा सावधानतेने वगळल्या.',
        unsupported_dialect: 'या डेटाबेस बोलीसाठी CHECK विश्लेषण समर्थित नाही.',
        resource_limit:
            'आकृती विश्लेषणासाठी खूप मोठी होती. अप्रमाणित मर्यादा वगळल्या.',
        excluded_unknown: 'ही मर्यादा फिल्टरने वगळलेल्या फील्डचा वापर करते.',
        unverified_detail: 'या मर्यादेचे अवलंबित्व ठरवता आले नाही.',
        invalid_detail: 'या मर्यादेची पडताळणी करता आली नाही.',
        analysis_unavailable:
            'या निर्यातीसाठी या मर्यादेची पडताळणी करता आली नाही.',
        resource_limit_detail:
            'आकृतीने विश्लेषण मर्यादा ओलांडल्यामुळे या मर्यादेचे विश्लेषण करता आले नाही.',
    },
    ne: {
        unverified_one:
            'यो बाध्यताले प्रयोग गरेको क्षेत्र निश्चित रूपमा पहिचान गर्न सकिएन।',
        unverified_other:
            'यी बाध्यताहरूले प्रयोग गरेका क्षेत्रहरू निश्चित रूपमा पहिचान गर्न सकिएन।',
        invalid_one: 'यो बाध्यता प्रमाणित गर्न सकिएन।',
        invalid_other: 'यी बाध्यताहरू प्रमाणित गर्न सकिएन।',
        local_policy:
            'आंशिक तालिका निर्यातमा स्थानीय डायाग्रामका लागि CHECK विश्लेषण उपलब्ध छैन।',
        service_unavailable:
            'विश्लेषण सेवा अस्थायी रूपमा उपलब्ध छैन। अप्रमाणित बाध्यताहरू सावधानीका लागि बाहिर राखिए।',
        unsupported_dialect:
            'यो डाटाबेस उपभाषाका लागि CHECK विश्लेषण समर्थित छैन।',
        resource_limit:
            'डायाग्राम विश्लेषणका लागि धेरै ठूलो थियो। अप्रमाणित बाध्यताहरू बाहिर राखिए।',
        excluded_unknown:
            'यो बाध्यताले फिल्टरले बाहिर राखेका क्षेत्रहरू प्रयोग गर्छ।',
        unverified_detail: 'यो बाध्यताको निर्भरता निर्धारण गर्न सकिएन।',
        invalid_detail: 'यो बाध्यता प्रमाणित गर्न सकिएन।',
        analysis_unavailable:
            'यो निर्यातका लागि यो बाध्यता प्रमाणित गर्न सकिएन।',
        resource_limit_detail:
            'डायाग्रामले विश्लेषण सीमा नाघेकाले यो बाध्यता विश्लेषण गर्न सकिएन।',
    },
    pt_BR: {
        unverified_one:
            'Não foi possível identificar com certeza os campos usados por esta restrição.',
        unverified_other:
            'Não foi possível identificar com certeza os campos usados por estas restrições.',
        invalid_one: 'Não foi possível validar esta restrição.',
        invalid_other: 'Não foi possível validar estas restrições.',
        local_policy:
            'A análise CHECK não está disponível para diagramas locais em exportações parciais de tabelas.',
        service_unavailable:
            'O serviço de análise está temporariamente indisponível. Restrições não verificadas foram excluídas por precaução.',
        unsupported_dialect:
            'A análise CHECK não é suportada para este dialeto de banco de dados.',
        resource_limit:
            'O diagrama era grande demais para análise. Restrições não verificadas foram excluídas.',
        excluded_unknown: 'Esta restrição usa campos excluídos pelo filtro.',
        unverified_detail:
            'Não foi possível determinar as dependências desta restrição.',
        invalid_detail: 'Não foi possível validar esta restrição.',
        analysis_unavailable:
            'Não foi possível verificar esta restrição para esta exportação.',
        resource_limit_detail:
            'Não foi possível analisar esta restrição porque o diagrama excedeu os limites de análise.',
    },
    ru: {
        unverified_one:
            'Не удалось надёжно определить поля, используемые этим ограничением.',
        unverified_other:
            'Не удалось надёжно определить поля, используемые этими ограничениями.',
        invalid_one: 'Не удалось проверить это ограничение.',
        invalid_other: 'Не удалось проверить эти ограничения.',
        local_policy:
            'Анализ CHECK недоступен для локальных диаграмм при частичном экспорте таблиц.',
        service_unavailable:
            'Служба анализа временно недоступна. Непроверенные ограничения исключены в целях предосторожности.',
        unsupported_dialect:
            'Анализ CHECK не поддерживается для этого диалекта СУБД.',
        resource_limit:
            'Диаграмма слишком велика для анализа. Непроверенные ограничения исключены.',
        excluded_unknown:
            'Это ограничение использует поля, исключённые фильтром.',
        unverified_detail:
            'Не удалось определить зависимости этого ограничения.',
        invalid_detail: 'Не удалось проверить это ограничение.',
        analysis_unavailable:
            'Не удалось проверить это ограничение для данного экспорта.',
        resource_limit_detail:
            'Не удалось проанализировать ограничение, так как диаграмма превысила лимиты анализа.',
    },
    te: {
        unverified_one:
            'ఈ నియమం ఉపయోగించే ఫీల్డ్‌లను నిర్ధారణగా గుర్తించలేకపోయాం.',
        unverified_other:
            'ఈ నియమాలు ఉపయోగించే ఫీల్డ్‌లను నిర్ధారణగా గుర్తించలేకపోయాం.',
        invalid_one: 'ఈ నియమాన్ని ధృవీకరించలేకపోయాం.',
        invalid_other: 'ఈ నియమాలను ధృవీకరించలేకపోయాం.',
        local_policy:
            'పాక్షిక పట్టిక ఎగుమతులపై స్థానిక రేఖాచిత్రాలకు CHECK విశ్లేషణ అందుబాటులో లేదు.',
        service_unavailable:
            'విశ్లేషణ సేవ తాత్కాలికంగా అందుబాటులో లేదు. ధృవీకరించని నియమాలు జాగ్రత్తగా తొలగించబడ్డాయి.',
        unsupported_dialect:
            'ఈ డేటాబేస్ మాండలికానికి CHECK విశ్లేషణకు మద్దతు లేదు.',
        resource_limit:
            'రేఖాచిత్రం విశ్లేషణకు చాలా పెద్దది. ధృవీకరించని నియమాలు తొలగించబడ్డాయి.',
        excluded_unknown: 'ఈ నియమం ఫిల్టర్ తొలగించిన ఫీల్డ్‌లను ఉపయోగిస్తుంది.',
        unverified_detail: 'ఈ నియమం యొక్క ఆధారాలను నిర్ణయించలేకపోయాం.',
        invalid_detail: 'ఈ నియమాన్ని ధృవీకరించలేకపోయాం.',
        analysis_unavailable: 'ఈ ఎగుమతికి ఈ నియమాన్ని ధృవీకరించలేకపోయాం.',
        resource_limit_detail:
            'రేఖాచిత్రం విశ్లేషణ పరిమితులను మించినందున ఈ నియమాన్ని విశ్లేషించలేకపోయాం.',
    },
    tr: {
        unverified_one:
            'Bu kısıtın kullandığı alanlar kesin olarak belirlenemedi.',
        unverified_other:
            'Bu kısıtların kullandığı alanlar kesin olarak belirlenemedi.',
        invalid_one: 'Bu kısıt doğrulanamadı.',
        invalid_other: 'Bu kısıtlar doğrulanamadı.',
        local_policy:
            'Kısmi tablo dışa aktarımlarında yerel diyagramlar için CHECK analizi kullanılamaz.',
        service_unavailable:
            'Analiz hizmeti geçici olarak kullanılamıyor. Doğrulanmamış kısıtlar önlem olarak hariç tutuldu.',
        unsupported_dialect:
            'Bu veritabanı lehçesi için CHECK analizi desteklenmiyor.',
        resource_limit:
            'Diyagram analiz için çok büyüktü. Doğrulanmamış kısıtlar hariç tutuldu.',
        excluded_unknown:
            'Bu kısıt, filtre tarafından hariç tutulan alanları kullanıyor.',
        unverified_detail: 'Bu kısıtın bağımlılıkları belirlenemedi.',
        invalid_detail: 'Bu kısıt doğrulanamadı.',
        analysis_unavailable: 'Bu dışa aktarma için bu kısıt doğrulanamadı.',
        resource_limit_detail:
            'Diyagram analiz sınırlarını aştığı için bu kısıt analiz edilemedi.',
    },
    uk: {
        unverified_one:
            'Не вдалося надійно визначити поля, які використовує це обмеження.',
        unverified_other:
            'Не вдалося надійно визначити поля, які використовують ці обмеження.',
        invalid_one: 'Не вдалося перевірити це обмеження.',
        invalid_other: 'Не вдалося перевірити ці обмеження.',
        local_policy:
            'Аналіз CHECK недоступний для локальних діаграм при частковому експорті таблиць.',
        service_unavailable:
            'Служба аналізу тимчасово недоступна. Неперевірені обмеження виключено з обережності.',
        unsupported_dialect:
            'Аналіз CHECK не підтримується для цього діалекту СУБД.',
        resource_limit:
            'Діаграма занадто велика для аналізу. Неперевірені обмеження виключено.',
        excluded_unknown: 'Це обмеження використовує поля, виключені фільтром.',
        unverified_detail: 'Не вдалося визначити залежності цього обмеження.',
        invalid_detail: 'Не вдалося перевірити це обмеження.',
        analysis_unavailable:
            'Не вдалося перевірити це обмеження для цього експорту.',
        resource_limit_detail:
            'Не вдалося проаналізувати обмеження, оскільки діаграма перевищила ліміти аналізу.',
    },
    vi: {
        unverified_one:
            'Không thể xác định chắc chắn các trường mà ràng buộc này sử dụng.',
        unverified_other:
            'Không thể xác định chắc chắn các trường mà các ràng buộc này sử dụng.',
        invalid_one: 'Không thể xác thực ràng buộc này.',
        invalid_other: 'Không thể xác thực các ràng buộc này.',
        local_policy:
            'Phân tích CHECK không khả dụng cho sơ đồ cục bộ khi xuất một phần bảng.',
        service_unavailable:
            'Dịch vụ phân tích tạm thời không khả dụng. Các ràng buộc chưa xác minh đã bị loại để phòng ngừa.',
        unsupported_dialect:
            'Phân tích CHECK không được hỗ trợ cho phương ngữ cơ sở dữ liệu này.',
        resource_limit:
            'Sơ đồ quá lớn để phân tích. Các ràng buộc chưa xác minh đã bị loại.',
        excluded_unknown: 'Ràng buộc này dùng các trường bị bộ lọc loại.',
        unverified_detail: 'Không thể xác định phụ thuộc của ràng buộc này.',
        invalid_detail: 'Không thể xác thực ràng buộc này.',
        analysis_unavailable:
            'Không thể xác minh ràng buộc này cho lần xuất này.',
        resource_limit_detail:
            'Không thể phân tích ràng buộc này vì sơ đồ vượt giới hạn phân tích.',
    },
};
