// بيانات الأسئلة النظرية (33 سؤال كامل)
const theoryData = [
    {
        number: 1,
        question: 'Define internal, external, and open-channel flows.',
        answer: 'التدفق الداخلي (Internal Flow): هو التدفق في الأنابيب أو القنوات حيث يكون السائل محصوراً بين أسطح صلبة.\nالتدفق الخارجي (External Flow): هو تدفق سائل غير محصور على سطح مثل لوحة أو سلك أو أنبوب.\nالتدفق في القنوات المفتوحة (Open-channel Flow): هو تدفق السوائل في قنوات تكون ممتلئة جزئياً بالسائل مع وجود سطح حر.'
    },
    {
        number: 2,
        question: 'What is a fluid? How does it differ from a solid? How does a gas differ from a liquid?',
        answer: 'السائل (Fluid): هو مادة من الحالة السائلة أو الغازية.\nالفرق عن المادة الصلبة: يتم الفرق بناءً على قدرة المادة على مقاومة إجهاد القص (التشوه). المادة الصلبة يمكنها مقاومة إجهاد القص من خلال التشوه المرن، بينما السائل يتشوه باستمرار تحت تأثير إجهاد القص مهما كان صغيراً.\nالفرق بين الغاز والسائل: الغاز قابل للانضغاط بشدة بينما السائل غير قابل للانضغاط تقريباً.'
    },
    {
        number: 3,
        question: 'Define incompressible flow and incompressible fluid. Must the flow of a compressible fluid necessarily be treated as compressible?',
        answer: 'التدفق غير القابل للانضغاط (Incompressible Flow): هو التدفق الذي تكون فيه الكثافة ثابتة تقريباً في جميع أنحاء التدفق.\nالمائع غير القابل للانضغاط (Incompressible Fluid): هو سائل ذو كثافة ثابتة (مثل الماء).\nليس بالضرورة: عند السرعات المنخفضة (أقل من 0.3 من سرعة الصوت)، يمكن اعتبار الغازات غير قابلة للانضغاط.'
    },
    {
        number: 4,
        question: 'What is forced flow? How does it differ from natural flow? Is flow caused by winds forced or natural flow?',
        answer: 'التدفق القسري (Forced Flow): هو تحريك السائل على سطح أو في أنبوب، بواسطة وسائل خارجية مثل مضخة أو مروحة.\nالتدفق الطبيعي (Natural Flow): هو حركة السائل نتيجة لوسائل طبيعية مثل تأثير الطفو (الهواء الساخن يَرتفع والهواء البارد يَنزل).\nتدفق الرياح هو تدفق طبيعي، حيث تنتج حركة الهواء عن اختلافات في درجة الحرارة والضغط في الغلاف الجوي.'
    },
    {
        number: 5,
        question: 'Consider the flow of air over the wings of an aircraft. Is this flow internal or external? How about the flow of gases through a jet engine?',
        answer: 'تدفق الهواء فوق أجنحة الطائرة هو تدفق خارجي لأن الهواء يتدفق حول سطح غير محصور.\nتدفق الغازات خلال محرك الطائرة هو تدفق داخلي لأن الغازات تتدفق في أنابيب (المحرك) محصورة بأسطح صلبة.'
    },
    {
        number: 6,
        question: 'What is a steady-flow process?',
        answer: 'عملية التدفق المستقر (Steady-flow Process): هي عملية لا تتغير فيها الخصائص (السرعة، الضغط، درجة الحرارة، إلخ) عند أي نقطة مع الزمن. يعني أن معدل التدفق الداخل يساوي معدل التدفق الخارج ولا يتراكم السائل داخل النظام.\nرياضياً: ∂/∂t = 0 لأي خاصية.'
    },
    {
        number: 7,
        question: 'Define stress, normal stress, shear stress, and pressure.',
        answer: 'الإجهاد (Stress): هو القوة لكل وحدة مساحة.\nالإجهاد العمودي (Normal Stress): هو المركبة العمودية للقوة المؤثرة على سطح لكل وحدة مساحة.\nإجهاد القص (Shear Stress): هو المركبة المماسية للقوة المؤثرة على سطح لكل وحدة مساحة.\nالضغط (Pressure): هو الإجهاد العمودي في سائل في حالة السكون.'
    },
    {
        number: 8,
        question: 'What is the difference between kg-mass and kg-force?',
        answer: 'كيلوجرام-كتلة (kg-mass): هو وحدة الكتلة في النظام الدولي (SI).\nكيلوجرام-قوة (kg-force): هو وحدة قوة. كيلوجرام-قوة واحدة هي القوة اللازمة لتسريع كتلة 1 كجم بمعدل 9.807 م/ث² (عجلة الجاذبية الأرضية).\nالتحويل: 1 كجم-قوة = 9.807 نيوتن.'
    },
    {
        number: 9,
        question: 'Define the force, and what is the Newton?',
        answer: 'القوة (Force): هي أي شيء ينتج حركة في جسم ساكن أو يوقف حركة جسم متحرك، أو يغير اتجاه حركة جسم أو يغير حجم أو شكل جسم.\nالنيوتن (Newton): هو القوة اللازمة لتسريع كتلة 1 كجم بتسارع 1 م/ث². وهو وحدة القوة في النظام الدولي (SI).'
    },
    {
        number: 10,
        question: 'What is specific gravity? How is it related to density?',
        answer: 'الثقل النوعي (Specific Gravity): هي نسبة كثافة مادة ما إلى كثافة مادة معيارية (الماء للسوائل).\nالعلاقة: الثقل النوعي = كثافة المادة / كثافة الماء.\nالثقل النوعي ليس له وحدات (كمية لا بعدية).'
    },
    {
        number: 11,
        question: 'What is viscosity? What is the cause of it in liquids and in gases? Do liquids or gases have higher dynamic viscosities?',
        answer: 'اللزوجة (Viscosity): هي مقياس "للتماسك" الداخلي للسائل أو "المقاومة للانسياب".\nالسبب في السوائل: التجاذب بين الجزيئات.\nالسبب في الغازات: التصادم بين الجزيئات.\nالسوائل عادة لها لزوجة ديناميكية أعلى من الغازات.'
    },
    {
        number: 12,
        question: 'What are the ordinary and absolute temperature scales in the SI and the English system?',
        answer: 'في النظام الدولي (SI):\n- المقياس العادي: سلزيوس (°C)\n- المقياس المطلق: كلفن (K)\n\nفي النظام الإنجليزي:\n- المقياس العادي: فهرنهايت (°F)\n- المقياس المطلق: رانكين (°R)'
    },
    {
        number: 13,
        question: 'Define the pressure. What are its units?',
        answer: 'الضغط (Pressure): هو القوة العمودية المؤثرة على وحدة المساحة.\n\nالوحدات:\n- النظام الدولي: باسكال (Pa) حيث 1 Pa = 1 N/m²\n- وحدات أخرى: بار (bar)، ضغط جوي (atm)، رطل/قدم² (lbf/ft²)، رطل/بوصة² (psi)'
    },
    {
        number: 14,
        question: 'Define The standard atmosphere.',
        answer: 'الضغط الجوي القياسي (Standard Atmosphere): هو الضغط الناتج عن عمود من الزئبق بطول 760 ملم عند درجة حرارة 0°م تحت تأثير عجلة الجاذبية الأرضية القياسية.\nيساوي 101.325 كيلوباسكال أو 1.01325 بار.'
    },
    {
        number: 15,
        question: 'What is the difference between gage pressure and absolute pressure?',
        answer: 'الضغط المطلق (Absolute Pressure): هو الضغط المقاس نسبة للفراغ المطلق (صفر ضغط).\nضغط المقياس (Gage Pressure): هو الفرق بين الضغط المطلق والضغط الجوي المحلي.\n\nالعلاقة: P_abs = P_atm + P_gage\nعندما يكون الضغط أقل من الجوي، يسمى ضغط فراغ (Vacuum Pressure).'
    },
    {
        number: 16,
        question: 'Someone claims that the absolute pressure in a liquid of constant density doubles when the depth is doubled. Do you agree? Explain.',
        answer: 'لا أوافق. الضغط المطلق في سائل ذي كثافة ثابتة لا يتضاعف عندما يتضاعف العمق. ما يتضاعف هو ضغط المقياس فقط.\n\nالشرح: الضغط المطلق = الضغط الجوي + ضغط المقياس\nP_abs = P_atm + ρgh\nإذا تضاعف العمق (h)، يتضاعف ضغط المقياس (ρgh) فقط، أما الضغط المطلق فيزيد ولكن لا يتضاعف إلا إذا كان الضغط الجوي صفراً.'
    },
    {
        number: 17,
        question: 'What are pressure transducers? What are its advantages?',
        answer: 'محولات الضغط (Pressure Transducers): أجهزة تستخدم تقنيات مختلفة لتحويل تأثير الضغط إلى تأثير كهربائي مثل تغيير في الجهد أو المقاومة أو السعة.\n\nالمزايا:\n- أصغر حجماً وأسرع استجابة\n- أكثر حساسية وموثوقية ودقة\n- يمكن قياس نطاق واسع من الضغوط\n- أسهل في التكامل مع أنظمة المراقبة والتحكم'
    },
    {
        number: 18,
        question: 'Define mass and volume flow rates. How are they related to each other?',
        answer: 'معدل التدفق الكتلي (Mass Flow Rate): هو كمية الكتلة المارة خلال مقطع عرضي في وحدة الزمن، وحدته كجم/ثانية.\nمعدل التدفق الحجمي (Volume Flow Rate): هو كمية الحجم المارة خلال مقطع عرضي في وحدة الزمن، وحدته م³/ثانية.\n\nالعلاقة بينهما: معدل التدفق الكتلي = الكثافة × معدل التدفق الحجمي\nṁ = ρQ'
    },
    {
        number: 19,
        question: 'Does the amount of mass entering a control volume has to be equal to the amount of mass leaving during an unsteady flow process?',
        answer: 'لا، في عملية التدفق غير المستقر، لا يجب أن تكون كمية الكتلة الداخلة مساوية لكمية الكتلة الخارجة. يمكن أن يتراكم السائل داخل الحجم التحكمي أو يتناقص.\n\nمعادلة الاستمرارية للتدفق غير المستقر:\nṁ_in - ṁ_out = dm_cv/dt\nحيث dm_cv/dt هو معدل تغير كتلة السائل داخل الحجم التحكمي.'
    },
    {
        number: 20,
        question: 'When is the flow through a control volume steady?',
        answer: 'يكون التدفق خلال حجم تحكمي مستقراً عندما يكون معدل تغير الكتلة داخل الحجم التحكمي يساوي الصفر.\n\nمن معادلة الاستمرارية:\nṁ_in - ṁ_out = dm_cv/dt = 0\nأي: ṁ_in = ṁ_out\nوهذا يعني أن معدل تدفق الكتلة الداخل يساوي معدل تدفق الكتلة الخارج.'
    },
    {
        number: 21,
        question: 'Consider a device with one inlet and one outlet. If the volume flow rates at the inlet and at the outlet are the same, is the flow through this device necessarily steady? Why?',
        answer: 'لا، التدفق ليس بالضرورة مستقراً حتى لو كان معدل تدفق الحجم عند المدخل والمخرج متساوياً. يكون التدفق مستقراً يجب أن يكون معدل تدفق الكتلة ثابتاً مع الزمن ولا تتغير المتغيرات مع الزمن عند أي موضع محدد.\n\nالسبب: إذا تغيرت الكثافة مع الزمن، فإن معدل تدفق الكتلة (ṁ = ρQ) قد يتغير حتى لو كان Q_in = Q_out.'
    },
    {
        number: 22,
        question: 'Consider an air compressor operating steadily. How would you compare the volume flow rates of the air at the compressor inlet and exit?',
        answer: 'إن الضاغط يعمل في حالة مستقرة، فإن معدل تدفق الكتلة الداخل يساوي معدل تدفق الكتلة الخارج:\nṁ_in = ṁ_out\nρ_in V_in A_in = ρ_out V_out A_out\n\nبما أن الهواء قابل للانضغاط، فإن كثافته تزداد عند الخروج (ρ_out > ρ_in)، وبالتالي:\nV_in A_in > V_out A_out\nأي أن معدل تدفق الحجم عند المدخل أكبر منه عند المخرج.'
    },
    {
        number: 23,
        question: 'What is mechanical energy? How does it differ from thermal energy? What are the forms of mechanical energy of a fluid stream?',
        answer: 'الطاقة الميكانيكية (Mechanical Energy): هي شكل من أشكال الطاقة التي يمكن تحويلها إلى شغل ميكانيكي بالكامل وبشكل مباشر بواسطة جهاز ميكانيكي مثل التوربين.\n\nتختلف عن الطاقة الحرارية: الطاقة الحرارية لا يمكن تحويلها إلى شغل مباشر وكامل بسبب قيود القانون الثاني للديناميكا الحرارية.\n\nأشكال الطاقة الميكانيكية لتيار مائع:\n1. الطاقة الحركية (v²/2)\n2. الطاقة الكامنة (gz)\n3. طاقة التدفق (P/ρ)'
    },
    {
        number: 24,
        question: 'What is mechanical efficiency? What does a mechanical efficiency of 100% mean for a hydraulic turbine?',
        answer: 'الكفاءة الميكانيكية (Mechanical Efficiency): هي نسبة الطاقة الميكانيكية الناتجة إلى الطاقة الميكانيكية الداخلة.\n\nللتوربين الهيدروليكي:\nη_mech = W_shaft,out / ΔĖ_mech,fluid\n\nكفاءة ميكانيكية 100% للتوربين الهيدروليكي تعني أن كل الطاقة الميكانيكية المستخرجة من المائع تحولت إلى شغل عمودي دون أي خسائر.'
    },
    {
        number: 25,
        question: 'How is the combined pump-motor efficiency of a pump and motor system defined? Can the combined pump-motor efficiency be greater than either the pump or the motor efficiency?',
        answer: 'الكفاءة المجتمعة لمضخة-محرك تُعرف بأنها نسبة الطاقة المفيدة الناتجة من المضخة إلى الطاقة الكهربائية الداخلة للمحرك:\nη_pump-motor = η_pump × η_motor\n\nلا يمكن أن تكون الكفاءة المجتمعة أكبر من كفاءة كل من المضخة أو المحرك بمفردهما، لأن كفاءة كل منهما أقل من الواحد الصحيح، وحاصل ضرب عددين أقل من الواحد الصحيح يكون أقل من أي منهما.'
    },
    {
        number: 26,
        question: 'Define turbine efficiency, generator efficiency, and combined turbine-generator efficiency.',
        answer: 'كفاءة التوربين (Turbine Efficiency): نسبة الشغل العمودي الناتج إلى التغير في الطاقة الميكانيكية للمائع.\nη_turbine = W_shaft,out / ΔĖ_mech,fluid\n\nكفاءة المولد (Generator Efficiency): نسبة الطاقة الكهربائية الناتجة إلى الشغل العمودي الداخل.\nη_generator = W_elec,out / W_shaft,in\n\nالكفاءة المجتمعة للتوربين-المولد:\nη_turbine-gen = η_turbine × η_generator'
    },
    {
        number: 27,
        question: 'Express the Bernoulli equation in three different ways using (a) energies, (b) pressures, and (c) heads.',
        answer: '(أ) باستخدام الطاقات (لكل وحدة كتلة):\nP₁/ρ + v₁²/2 + gz₁ = P₂/ρ + v₂²/2 + gz₂\n\n(ب) باستخدام الضغوط:\nP₁ + ½ρv₁² + ρgz₁ = P₂ + ½ρv₂² + ρgz₂\n\n(ج) باستخدام الرؤوس (Heads):\nP₁/ρg + v₁²/2g + z₁ = P₂/ρg + v₂²/2g + z₂\n\nحيث:\nP/ρg = رأس الضغط\nv²/2g = رأس السرعة\nz = رأس الارتفاع'
    },
    {
        number: 28,
        question: 'Define static, dynamic, and hydrostatic pressure. Under what conditions is their sum constant for a flow stream?',
        answer: 'الضغط الساكن (Static Pressure): هو الضغط الترموديناميكي الحقيقي للمائع.\nالضغط الديناميكي (Dynamic Pressure): هو الضغط الناتج عندما يُوقف تدفق المائع بشكل إيزنتروبي.\nالضغط الهيدروستاتيكي (Hydrostatic Pressure): هو الضغط الناتج عن ارتفاع عمود المائع.\n\nشرط ثبات مجموعهم: عندما يكون التدفق مستقراً، غير قابل للانضغاط، وتأثيرات الاحتكاك مهملة.'
    },
    {
        number: 29,
        question: 'What is stagnation pressure? Explain how it can be measured.',
        answer: 'ضغط الركود (Stagnation Pressure): هو الضغط عند نقطة يتوقف فيها المائع تماماً بشكل إيزنتروبي.\n\nالقياس: يُستخدم أنبوب بيتو (Pitot Tube) الذي يُوقف تدفق المائع عند فتحته الأمامية.\n\nالعلاقة:\nP_stagnation = P_static + P_dynamic = P + ½ρv²\n\nحيث P هو الضغط الساكن، و v هي سرعة المائع.'
    },
    {
        number: 30,
        question: 'Define pressure head, velocity head, and elevation head for a fluid stream and express them for a fluid stream whose pressure is P, velocity is V, and elevation is Z.',
        answer: 'رأس الضغط (Pressure Head): هو الارتفاع الذي يعبر عن الضغط الساكن للمائع.\nرأس السرعة (Velocity Head): هو الارتفاع الذي يعبر عن سرعة تدفق المائع.\nرأس الارتفاع (Elevation Head): هو الارتفاع الذي يعبر عن موقع المائع بالنسبة لمستوى مرجعي.\n\nالتعبير:\nرأس الضغط = P/ρg\nرأس السرعة = V²/2g\nرأس الارتفاع = Z'
    },
    {
        number: 31,
        question: 'What are the different mechanisms for transferring energy to or from a control volume?',
        answer: 'آليات نقل الطاقة إلى أو من حجم تحكمي:\n1. عن طريق نقل الكتلة: تحمل الكتلة الداخلة أو الخارجة الطاقة معها.\n2. عن طريق نقل الحرارة: إضافة أو إزالة حرارة من النظام.\n3. عن طريق الشغل: سحب شغل من الحجم التحكمي (توربين) أو بذل شغل على الحجم التحكمي (مضخة).'
    },
    {
        number: 32,
        question: 'What is flow energy? Do fluids at rest possess any flow energy?',
        answer: 'طاقة التدفق (Flow Energy): هي الطاقة اللازمة لدفع وحدة كتلة من المائع إلى داخل أو خارج حجم تحكمي. وهي مكافئة للشغل Pv حيث P هو الضغط و v هو الحجم النوعي.\n\nالمائع في حالة السكون: لا، السائل في حالة السكون لا تمتلك طاقة تدفق لأنها لا تتدفق داخل أو خارج أي نظام.'
    },
    {
        number: 33,
        question: 'Express the Bernoulli equation. What are its limitations?',
        answer: 'معادلة برنولي:\nP₁/ρ + v₁²/2 + gz₁ = P₂/ρ + v₂²/2 + gz₂\n\nالقيود:\n1. التدفق مستقر\n2. المائع غير قابل للانضغاط\n3. التدفق على طول خط تيار واحد\n4. تأثيرات الاحتكاك مهملة (تدفق غير لزج)\n5. لا وجود لشغل ميكانيكي (مضخات أو توربينات) بين النقطتين\n6. لا توجد انتقالات حرارية ذات تأثير ملحوظ\n\nفي التطبيقات العملية، تُضاف عبارة الخسائر (h_L) ومعادلة الشغل (w_pump, w_turbine) إلى معادلة برنولي لزيادة الدقة.'
    }
];