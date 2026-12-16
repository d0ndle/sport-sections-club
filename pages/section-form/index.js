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
                    <p id="form-error" class="club-error" role="alert"></p>
                    <form id="section-form" class="club-form"></form>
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
        for (const name of ['sportName', 'coachName', 'ageGroup', 'monthlyPrice']) {
            form.elements[name].required = true
        }
        form.elements.monthlyPrice.min = '0.01'
        form.elements.monthlyPrice.step = '0.01'
        form.insertAdjacentHTML('beforeend',
            '<button type="submit" class="btn club-btn club-btn--blue">Сохранить</button>')
        form.addEventListener('submit', event => this.save(event))
    }

    async save(event) {
        event.preventDefault()
        const form = event.currentTarget
        const notice = this.parent.querySelector('#form-error')
        const button = form.querySelector('button')
        if (button.disabled) return
        const data = Object.fromEntries(new FormData(form))
        for (const key of Object.keys(data)) data[key] = data[key].trim()
        if (!data.sportName || !data.coachName || !data.ageGroup) {
            notice.textContent = 'Укажите вид спорта, тренера и возрастную группу'
            return
        }
        data.monthlyPrice = Number(data.monthlyPrice)
        button.disabled = true
        notice.textContent = ''
        try {
            if (this.id === null) await ajax.post(sectionUrls.create(), data)
            else await ajax.patch(sectionUrls.byId(this.id), data)
            if (form.isConnected) this.clickHome()
        } catch (error) {
            notice.textContent = error.message
            button.disabled = false
        }
    }

    clickHome() {
        new SectionsPage(this.parent).render()
    }

    async render() {
        this.parent.innerHTML = this.getHTML()
        const pageElement = this.parent.firstElementChild
        new ClubHeaderComponent(document.getElementById('club-header-root')).render(this.clickHome.bind(this))
        if (this.id === null) {
            this.renderFields()
            return
        }
        try {
            const section = await ajax.get(sectionUrls.byId(this.id))
            if (this.parent.firstElementChild === pageElement) this.renderFields(section)
        } catch (error) {
            pageElement.querySelector('#form-error').textContent = error.message
        }
    }
}
