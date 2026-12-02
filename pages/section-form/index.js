import { ClubHeaderComponent } from '../../components/club-header/index.js'
import { SectionsPage } from '../sections/index.js'
import { ajax } from '../../modules/ajax.js'
import { sectionUrls } from '../../modules/sectionUrls.js'
import { escapeHtml } from '../../modules/escapeHtml.js'

const fields = [
    ['sportName', 'Вид спорта', 'text'],
    ['coachName', 'Тренер', 'text'],
    ['ageGroup', 'Возрастная группа', 'text'],
    ['monthlyPrice', 'Стоимость в месяц, ₽', 'number'],
    ['schedule', 'Расписание', 'text'],
    ['description', 'Описание', 'textarea'],
    ['imageSrc', 'Путь к изображению', 'text'],
]

export class SectionFormPage {
    constructor(parent, id = null) {
        this.parent = parent
        this.id = id
    }

    getHTML() {
        const title = this.id === null ? 'Добавление секции' : 'Редактирование секции'
        return `
            <div id="section-form-page">
                <div id="club-header-root"></div>
                <main class="container py-4">
                    <h1 class="club-page-title">${title}</h1>
                    <p class="text-muted">Поля можно заполнить. Сохранение будет добавлено в ЛР6.</p>
                    <p id="form-error" class="club-error" role="alert"></p>
                    <form id="section-form" class="club-form" novalidate></form>
                </main>
            </div>`
    }

    renderFields(section = {}) {
        const form = this.parent.querySelector('#section-form')
        form.innerHTML = fields.map(([name, label, type]) => {
            const value = escapeHtml(section[name] ?? '')
            const control = type === 'textarea'
                ? `<textarea id="field-${name}" name="${name}" class="form-control" rows="4">${value}</textarea>`
                : `<input id="field-${name}" name="${name}" class="form-control" type="${type}" value="${value}">`
            return `<div><label class="form-label" for="field-${name}">${label}</label>${control}</div>`
        }).join('')
        // В ЛР5 форма демонстрирует поля, но не отправляет POST/PATCH.
        form.addEventListener('submit', event => event.preventDefault())
    }

    clickHome() {
        new SectionsPage(this.parent).render()
    }

    render() {
        this.parent.innerHTML = this.getHTML()
        const pageElement = this.parent.firstElementChild
        new ClubHeaderComponent(document.getElementById('club-header-root')).render(this.clickHome.bind(this))
        if (this.id === null) {
            this.renderFields()
            return
        }
        ajax.get(sectionUrls.byId(this.id), (section, status, error) => {
            if (this.parent.firstElementChild !== pageElement) return
            if (status !== 200 || !section) {
                this.parent.querySelector('#form-error').textContent = error || 'Секция не найдена'
                return
            }
            this.renderFields(section)
        })
    }
}
