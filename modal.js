/* Попап с формой заявки: один на все страницы. Подключается до main.js, чтобы тот дорисовал уголки рамок.
   data-endpoint — адрес, куда уходит заявка (POST, multipart/form-data) */
document.body.insertAdjacentHTML('beforeend', `
<dialog class="modal" id="calc" aria-labelledby="calc-title">
  <div class="modal__panel box">
    <button class="modal__close box" type="button" data-close aria-label="Закрити"><i></i><i></i></button>

    <form class="form" data-endpoint="" novalidate>
      <input type="hidden" name="service">
      <h2 class="form__title" id="calc-title">Оцініть вартість ремонту</h2>
      <p class="form__lead">Заповніть форму, і майстер звʼяжеться з вами</p>

      <fieldset class="field services-pick" aria-describedby="e-service" hidden disabled>
        <legend>Оберіть послуги (можна кілька)</legend>
        <div class="sizes">
          <label class="size box"><input type="checkbox" name="service" value="Фарбування дисків">Фарбування дисків</label>
          <label class="size box"><input type="checkbox" name="service" value="Фарбування супортів">Фарбування супортів</label>
          <label class="size box"><input type="checkbox" name="service" value="Полірування">Полірування</label>
          <label class="size box"><input type="checkbox" name="service" value="Алмазна проточка">Алмазна проточка</label>
          <label class="size box"><input type="checkbox" name="service" value="Ремонт дисків">Ремонт дисків</label>
          <label class="size box"><input type="checkbox" name="service" value="Шиномонтаж">Шиномонтаж</label>
          <label class="size box"><input type="checkbox" name="service" value="Браш-шліфування">Браш-шліфування</label>
        </div>
        <p class="field__err" id="e-service" hidden>Оберіть хоча б одну послугу</p>
      </fieldset>

      <div class="form__row">
        <div class="field">
          <label for="f-name">Імʼя</label>
          <input id="f-name" name="name" type="text" autocomplete="given-name" placeholder="Олександр" required aria-describedby="e-name">
          <p class="field__err" id="e-name" hidden>Вкажіть імʼя</p>
        </div>
        <div class="field">
          <label for="f-phone">Номер телефону</label>
          <input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380 XX XXX XX XX" required aria-describedby="e-phone">
          <p class="field__err" id="e-phone" hidden>Перевірте номер телефону</p>
        </div>
      </div>

      <fieldset class="field diameter-pick">
        <legend>Діаметр дисків</legend>
        <div class="sizes">
          <label class="size box"><input type="radio" name="diameter" value="R16">R16</label>
          <label class="size box"><input type="radio" name="diameter" value="R17">R17</label>
          <label class="size box"><input type="radio" name="diameter" value="R18">R18</label>
          <label class="size box"><input type="radio" name="diameter" value="R19">R19</label>
          <label class="size box"><input type="radio" name="diameter" value="R20+">R20+</label>
        </div>
      </fieldset>

      <div class="field for-order">
        <label for="f-task">Що потрібно зробити?</label>
        <textarea id="f-task" name="task" rows="2" placeholder="Відновити бордюрку та перефарбувати диски в графіт"></textarea>
      </div>

      <div class="field for-order">
        <label for="f-photos" id="l-photos">Фотографії дисків</label>
        <div class="photos">
          <label class="photos__add box">
            <input id="f-photos" type="file" accept="image/*" multiple aria-describedby="e-photos">
            <span class="photos__plus" aria-hidden="true"></span>Додати
          </label>
        </div>
        <p class="field__err" id="e-photos" role="status" hidden></p>
      </div>

      <button class="cta form__submit" type="submit"><span>Надіслати на оцінку</span></button>
      <p class="form__status" role="alert" hidden></p>
    </form>

    <div class="done" hidden tabindex="-1">
      <h2 class="form__title">Заявку надіслано</h2>
      <p class="form__lead">Майстер перегляне заявку й зателефонує вам</p>
      <button class="cta" type="button" data-close><span>Добре</span></button>
    </div>
  </div>
</dialog>`);
