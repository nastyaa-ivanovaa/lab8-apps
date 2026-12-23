document.addEventListener("DOMContentLoaded", () => {

    const callbackForm = document.getElementById("callbackForm");
    const callbackResult = document.getElementById("callbackResult");

    if (callbackForm) {
        callbackForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("callbackName").value.trim();
            const email = document.getElementById("callbackEmail").value.trim();
            const phone = document.getElementById("callbackPhone").value.trim();
            const message = document.getElementById("callbackMessage").value.trim();

            alert(
                "Заявка с первой формы отправлена!\n" +
                "Имя: " + name + "\n" +
                "Email: " + email + "\n" +
                "Телефон: " + phone + "\n" +
                "Сообщение: " + message
            );

            callbackResult.innerHTML =
                "<strong>Данные первой формы:</strong><br>" +
                "Имя: " + name + "<br>" +
                "Email: " + email + "<br>" +
                "Телефон: " + phone + "<br>" +
                "Сообщение: " + message;
            callbackResult.classList.add("visible");

            callbackForm.reset();
        });
    }

    const subscribeForm = document.getElementById("subscribeForm");
    const subscribeResult = document.getElementById("subscribeResult");

    const subName = document.getElementById("subName");
    const subEmail = document.getElementById("subEmail");
    const subTopic = document.getElementById("subTopic");

    const subNameError = document.getElementById("subNameError");
    const subEmailError = document.getElementById("subEmailError");
    const subTopicError = document.getElementById("subTopicError");

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function setError(element, errorElement, text) {
        if (text) {
            errorElement.textContent = text;
            element.classList.add("input-error");
            return false;
        } else {
            errorElement.textContent = "";
            element.classList.remove("input-error");
            return true;
        }
    }

    function validateSubscribeField(field) {
        if (field === "name") {
            const val = subName.value.trim();
            if (val === "") return setError(subName, subNameError, "Введите имя.");
            if (val.length < 2) return setError(subName, subNameError, "Имя должно быть не менее 2 символов.");
            return setError(subName, subNameError, "");
        }

        if (field === "email") {
            const val = subEmail.value.trim();
            if (val === "") return setError(subEmail, subEmailError, "Введите email.");
            if (!isValidEmail(val)) return setError(subEmail, subEmailError, "Неверный формат email (пример: user@mail.ru).");
            return setError(subEmail, subEmailError, "");
        }

        if (field === "topic") {
            const val = subTopic.value;
            if (val === "") return setError(subTopic, subTopicError, "Выберите тему рассылки.");
            return setError(subTopic, subTopicError, "");
        }
    }

    subName.addEventListener("input", () => validateSubscribeField("name"));
    subEmail.addEventListener("input", () => validateSubscribeField("email"));
    subTopic.addEventListener("change", () => validateSubscribeField("topic"));

    if (subscribeForm) {
        subscribeForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const isNameValid = validateSubscribeField("name");
            const isEmailValid = validateSubscribeField("email");
            const isTopicValid = validateSubscribeField("topic");

            if (!isNameValid || !isEmailValid || !isTopicValid) {
                return;
            }

            const name = subName.value.trim();
            const email = subEmail.value.trim();
            const topic = subTopic.value;

            alert(
                "Вы успешно подписались на рассылку!\n" +
                "Имя: " + name + "\n" +
                "Email: " + email + "\n" +
                "Тема: " + topic
            );

            subscribeResult.innerHTML =
                "<strong>Данные подписки:</strong><br>" +
                "Имя: " + name + "<br>" +
                "Email: " + email + "<br>" +
                "Тема рассылки: " + topic;
            subscribeResult.classList.add("visible");

            subscribeForm.reset();
        });
    }

    const featuresTitle = document.getElementById("featuresTitle");
    if (featuresTitle) {
        featuresTitle.addEventListener("click", function () {
            this.style.color = "#6b73ff";
            this.style.textShadow = "2px 2px 6px rgba(107, 115, 255, 0.4)";
       });
    }

    const phoneImage = document.getElementById("phoneImage");
    if (phoneImage) {
        let isDimmed = false;
        phoneImage.style.cursor = "pointer";

        phoneImage.addEventListener("click", function () {
            if (!isDimmed) {
                this.style.opacity = "0.3";
                this.style.border = "6px solid #ffd600";
                this.style.borderRadius = "20px";
                isDimmed = true;
            } else {
                this.style.opacity = "1";
                this.style.border = "none";
                isDimmed = false;
            }
        });
    }
});