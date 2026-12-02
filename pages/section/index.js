import { ClubHeaderComponent } from '../../components/club-header/index.js'
import { SportSectionDetailsComponent } from '../../components/sport-section-details/index.js'
import { SectionsPage } from '../sections/index.js'
import { SectionFormPage } from '../section-form/index.js'
import { ajax } from '../../modules/ajax.js'
import { sectionUrls } from '../../modules/sectionUrls.js'

export class SectionPage {
    constructor(parent, id) {
        this.parent = parent
        this.id = id
    }

    getHTML() {
        return `
            <div id="section-page">
                <div id="club-header-root"></div>
                <main class="container py-4">
                    <div id="section-details-root"><p class="text-muted">Загрузка секции...</p></div>
                </main>
            </div>`
    }

    clickHome() {
        new SectionsPage(this.parent).render()
    }

    clickEdit() {
        new SectionFormPage(this.parent, this.id).render()
    }

    render() {
        this.parent.innerHTML = this.getHTML()
        const pageElement = this.parent.firstElementChild
        new ClubHeaderComponent(document.getElementById('club-header-root')).render(this.clickHome.bind(this))
        ajax.get(sectionUrls.byId(this.id), (sportSection, status, error) => {
            if (this.parent.firstElementChild !== pageElement) return
            const root = this.parent.querySelector('#section-details-root')
            if (!root) return
            if (status !== 200 || !sportSection) {
                root.innerHTML = ''
                const notice = document.createElement('p')
                notice.className = 'club-error'
                notice.textContent = error || 'Секция не найдена'
                root.append(notice)
                return
            }
            root.innerHTML = ''
            new SportSectionDetailsComponent(root).render(sportSection, this.clickEdit.bind(this))
        })
    }
}
