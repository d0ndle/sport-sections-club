import { escapeHtml } from '../../modules/escapeHtml.js'

// Два поля передают странице текущие значения фильтров.
export class SectionsFilterComponent {
    constructor(parent) {
        this.parent = parent
    }

    addListeners(listener) {
        const sportInput = this.parent.querySelector('#sections-filter')
        const coachInput = this.parent.querySelector('#sections-coach-filter')
        const notify = () => listener(sportInput.value, coachInput.value)
        sportInput.addEventListener('input', notify)
        coachInput.addEventListener('input', notify)
    }

    getHTML(sportFilter, coachFilter) {
        return `
            <div class="row g-2">
                <div class="col-12 col-sm-6">
                    <label class="form-label" for="sections-filter">Вид спорта</label>
                    <input id="sections-filter" class="form-control club-filter" type="search"
                           placeholder="Футбол, хоккей…" value="${escapeHtml(sportFilter)}">
                </div>
                <div class="col-12 col-sm-6">
                    <label class="form-label" for="sections-coach-filter">Тренер</label>
                    <input id="sections-coach-filter" class="form-control club-filter" type="search"
                           placeholder="Имя или фамилия" value="${escapeHtml(coachFilter)}">
                </div>
            </div>`
    }

    render(sportFilter, coachFilter, listener) {
        this.parent.insertAdjacentHTML('beforeend', this.getHTML(sportFilter, coachFilter))
        this.addListeners(listener)
    }
}
