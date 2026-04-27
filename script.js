// === 1. 資料結構區 ===

// 修改：Courses 資料維持不變
const coursesData = [
    {
        name: "電子學",
        semester: "113-1", // 補充實際修課學期
        category: "Hardware",
        skillsLearned: ["半導體元件特性", "放大器電路設計"],
        description: "掌握半導體內部物理機制與元件特性。具備分析並建構基礎電子電路實體模型的能力。"
    },
    {
        name: "電路學",
        semester: "113-1",
        category: "Hardware",
        skillsLearned: ["節點分析", "暫態分析", "電路網路定理"],
        description: "建立電路系統運作的直覺與嚴謹分析邏輯。能熟練獨立求解複雜的直流、交流與暫態電路。"
    },
    {
        name: "工程數學",
        semester: "112-2",
        category: "Advanced Math",
        skillsLearned: ["常微分方程 (ODE)", "拉普拉斯轉換", "系統建模"],
        description: "運用進階數學工具建立工程問題的精準物理模型。具備將抽象數理推演轉化為實際系統分析的能力。"
    }
];

// 修改：Projects 資料結構，新增 imagePath 欄位
const projectsData = [
    {
        name: "8位元 CPU 架構設計 (電腦系統專案)",
        shortDescription: "從零打造具備中央處理器。",
        detailedDescription: "基於馮·紐曼架構，獨立設計 ALU、暫存器檔案與控制單元。專案展示數位邏輯設計能力。",
        techStack: ["Verilog", "Digital Logic", "PSpice"],
        imagePath: "./assets/images/diag-cell.png", // 新增：Image 2 Holographic Cell Diagnostic
        githubLink: "#",
        status: "Completed"
    },
    {
        name: "Linux 客製化核心模組專案",
        shortDescription: "實作並掛載客製化的 Linux 核心模組，攔截系統呼叫。",
        detailedDescription: "深入 Linux 作業系統底層，撰寫 C 語言模組攔截系統呼叫 (System Calls)，進行記憶體配置監控除錯。專案展現作業底層掌控力能力。",
        techStack: ["C", "Linux CLI", "Kernel Caches"],
        imagePath: "./assets/images/blueprint-rail.png", // 新增：Image 3 Blueprint Plasma Rail
        githubLink: "#",
        status: "Completed"
    }
];

// 修改：Skills 資料維持不變
const skillsData = {
    programming: [
        "Verilog (數位邏輯設計)",
        "C / C++ (預設，請補充實際使用語言)"
    ],
    tools: [
        "PSpice (電路模擬)",
        "Linux CLI",
        "Git / 系統版本控制"
    ]
};

// === 2. 渲染邏輯區 (DOM Manipulation) ===

document.addEventListener('DOMContentLoaded', () => {
    console.log(">> SYSTEM.RUNNING_CYBER_INTERFACE_v2.1");

    // === 新增：手機版導覽列控制邏輯 ===
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');

    // 點擊漢堡按鈕，展開/收起選單
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });
    }

    // 點擊任何一個導覽列連結後，自動收起選單（提升手機版體驗）
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenuBtn.classList.contains('active')) {
                mobileMenuBtn.classList.remove('active');
                navLinksContainer.classList.remove('active');
            }
        });
    });

    // 渲染 Skills
    const skillsContainer = document.getElementById('skills-container');
    let skillsHTML = '';
    for (const [category, skills] of Object.entries(skillsData)) {
        if (skills.length > 0) {
            skillsHTML += `
                <div class="skill-category">
                    <h3 class="skill-title">// ${category.toUpperCase()}</h3>
                    <ul class="skill-list">
                        ${skills.map(skill => `<li><span class="text-blue">></span> ${skill}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
    }
    if (skillsContainer) skillsContainer.innerHTML = skillsHTML;

    // 渲染 Courses
    const coursesContainer = document.getElementById('courses-container');
    if (coursesContainer) {
        coursesContainer.innerHTML = coursesData.map(course => `
            <div class="card-item">
                <h3 class="card-title">${course.name}</h3>
                <p class="card-subtitle">SEMESTER: ${course.semester} | ${course.category}</p>
                <p class="card-desc">${course.description}</p>
                <div class="tech-tags">
                    ${course.skillsLearned.map(skill => `<span class="tech-tag">${skill}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    // 修改：渲染 Projects，加入圖片容器渲染邏輯
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer) {
        projectsContainer.innerHTML = projectsData.map(project => `
            <div class="card-item">
                <div class="card-image-wrapper">
                    <img src="${project.imagePath}" alt="${project.name} Diagnostic" class="card-image">
                </div>
                
                <h3 class="card-title">${project.name}</h3>
                <p class="card-subtitle">> ${project.shortDescription}</p>
                <p class="card-detail">${project.detailedDescription}</p>
                <div class="tech-tags">
                    ${project.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="card-links">
                    ${project.githubLink !== '#' ? `<a href="${project.githubLink}" target="_blank">[ SOURCE_CODE ]</a>` : '<span style="color:var(--text-secondary); font-size:0.85rem;">[ OFFLINE ]</span>'}
                </div>
            </div>
        `).join('');
    }
});