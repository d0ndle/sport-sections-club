import { escapeHtml } from '../../modules/escapeHtml.js'

// подробная информация о секции на странице «Подробнее»
export class SportSectionDetailsComponent {
    constructor(parent) {
        this.parent = parent
    }

    getHTML(sportSection) {
        return (
            `
                <div class="card club-details">
                    <div class="row g-0">
                        <div class="col-md-5">
                            <img src="${escapeHtml(sportSection.imageSrc || 'images/club.svg')}" class="img-fluid club-details__image" alt="${escapeHtml(sportSection.sportName)}">
                        </div>
                        <div class="col-md-7">
                            <div class="card-body">
                                <h2 class="club-details__title">${escapeHtml(sportSection.sportName)}</h2>
                                <p class="card-text">${escapeHtml(sportSection.description)}</p>
                                <ul class="list-unstyled club-details__facts">
                                    <li><b>Тренер:</b> ${escapeHtml(sportSection.coachName)}</li>
                                    <li><b>Возраст:</b> ${escapeHtml(sportSection.ageGroup)}</li>
                                    <li><b>Расписание:</b> ${escapeHtml(sportSection.schedule)}</li>
                                </ul>
                                <p class="club-card__price">${escapeHtml(sportSection.monthlyPrice)} ₽ / мес.</p>
                                <button id="section-edit" class="btn club-btn club-btn--blue" type="button">Редактировать</button>
                            </div>
                        </div>
                    </div>
                </div>
            `
        )
    }

    render(sportSection, editListener) {
        const html = this.getHTML(sportSection)
        this.parent.insertAdjacentHTML('beforeend', html)
        document.getElementById('section-edit').addEventListener('click', editListener)
    }
}
