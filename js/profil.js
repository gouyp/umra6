document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "userProfile_v2";
    const SESSION_KEY = "activeSession_v2";

    function generateNewUserId() {
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        return `USR-${randomNum}`;
    }

    const defaultData = {
        id: generateNewUserId(),
        name: "mostafa",
        email: "mostafa@gamil.com",
        phone: "0100000023",
        location: "مصر / القاهره",
        avatar: "https://ui-avatars.com/api/?name=Ahmed+Ali&background=0f766e&color=fff&size=200"
    };

    function loadUser() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return { ...defaultData };
            const parsed = JSON.parse(raw);
            return {
                id: parsed.id || generateNewUserId(),
                name: parsed.name || defaultData.name,
                email: parsed.email || defaultData.email,
                phone: parsed.phone || defaultData.phone,
                location: parsed.location || defaultData.location,
                avatar: parsed.avatar || defaultData.avatar
            };
        } catch {
            return { ...defaultData };
        }
    }

    function persistUser(data) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            return true;
        } catch {
            return false;
        }
    }

    let user = loadUser();

    if (!sessionStorage.getItem(SESSION_KEY)) {
        user.id = generateNewUserId();
        sessionStorage.setItem(SESSION_KEY, "true");
        persistUser(user);
    }

    let tempAvatar = user.avatar;
    const modal = document.getElementById("editModal");

    const els = {
        idBadge: document.getElementById("info-id-badge"),
        nameDisplay: document.getElementById("profile-name-display"),
        fullName: document.getElementById("info-fullname"),
        email: document.getElementById("info-email"),
        phone: document.getElementById("info-phone"),
        location: document.getElementById("info-location"),
        avatar: document.getElementById("user-avatar"),
        editName: document.getElementById("edit-name"),
        editEmail: document.getElementById("edit-email"),
        editPhone: document.getElementById("edit-phone"),
        editLocation: document.getElementById("edit-location"),
        editFile: document.getElementById("edit-avatar-file"),
        editForm: document.getElementById("editForm"),
        regenBtn: document.getElementById("regenIdBtn"),
        openEditBtn: document.getElementById("openEditBtn"),
        avatarEditBtn: document.getElementById("avatarEditBtn"),
        cancelEditBtn: document.getElementById("cancelEditBtn"),
        themeBtn: document.getElementById("themeBtn")
    };

    function renderProfile() {
        if (els.idBadge) els.idBadge.textContent = user.id;
        if (els.nameDisplay) els.nameDisplay.textContent = user.name;
        if (els.fullName) els.fullName.textContent = user.name;
        if (els.email) els.email.textContent = user.email;
        if (els.phone) els.phone.textContent = user.phone;
        if (els.location) els.location.textContent = user.location;
        if (els.avatar) els.avatar.src = user.avatar;
    }

    function openModal() {
        if (!modal) return;
        if (els.editName) els.editName.value = user.name;
        if (els.editEmail) els.editEmail.value = user.email;
        if (els.editPhone) els.editPhone.value = user.phone;
        if (els.editLocation) els.editLocation.value = user.location;
        if (els.editFile) els.editFile.value = "";
        tempAvatar = user.avatar;
        modal.classList.add("show-modal");
        modal.style.display = "flex";
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove("show-modal");
        modal.style.display = "none";
    }

    if (els.regenBtn) {
        els.regenBtn.addEventListener("click", () => {
            user.id = generateNewUserId();
            persistUser(user);
            renderProfile();
        });
    }

    if (els.openEditBtn) els.openEditBtn.addEventListener("click", openModal);
    if (els.avatarEditBtn) els.avatarEditBtn.addEventListener("click", openModal);
    if (els.cancelEditBtn) els.cancelEditBtn.addEventListener("click", closeModal);

    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });
    }

    if (els.editFile) {
        els.editFile.addEventListener("change", (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                tempAvatar = ev.target.result;
            };
            reader.readAsDataURL(file);
        });
    }

    if (els.editForm) {
        els.editForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const nextName = els.editName ? els.editName.value.trim() : "";
            const nextEmail = els.editEmail ? els.editEmail.value.trim() : "";
            const nextPhone = els.editPhone ? els.editPhone.value.trim() : "";
            const nextLocation = els.editLocation ? els.editLocation.value.trim() : "";

            if (!nextName || !nextEmail || !nextPhone || !nextLocation) return;

            const updatedUser = {
                ...user,
                name: nextName,
                email: nextEmail,
                phone: nextPhone,
                location: nextLocation,
                avatar: tempAvatar
            };

            const saved = persistUser(updatedUser);
            if (!saved && updatedUser.avatar !== user.avatar) {
                updatedUser.avatar = user.avatar;
                persistUser(updatedUser);
                alert("حجم الصورة كبير جداً لحفظها في المتصفح، تم حفظ البيانات النصية فقط.");
            }

            user = updatedUser;
            renderProfile();
            closeModal();
        });
    }

    if (els.themeBtn) {
        els.themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            try {
                localStorage.setItem("darkMode", String(isDark));
            } catch {}
        });
    }

    if (localStorage.getItem("darkMode") === "true") {
        document.body.classList.add("dark-mode");
    }

    renderProfile();
});