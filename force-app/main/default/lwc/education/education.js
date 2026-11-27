import { LightningElement } from 'lwc';

import ICONS from '@salesforce/resourceUrl/Icons';
import JPEGS from '@salesforce/resourceUrl/JPEGs';
import PNGS from '@salesforce/resourceUrl/PNGs';

export default class Education extends LightningElement {
    // https://icons8.com/icons/set/external-link
    iconExternalURL = ICONS + '/icons8-external-link-16.png';

    imageClaudeArchitectFoundationsCert = PNGS + '/certClaudeArchitectFoundations.png';

    imageSalesforcePlatformDeveloperCert = PNGS + '/certSalesforcePlatformDeveloper.png';
    imageSalesforcePlatformAppBuilderCert = PNGS + '/certSalesforcePlatformAppBuilder.png';
    imageSalesforcePlatformAdminCert = PNGS + '/certSalesforcePlatformAdministrator.png';
    imageSalesforceAgentforceSpecialistCert = PNGS + '/certSalesforceAgentforceSpecialist.png';

    imageCloudCodeAcademyCert = PNGS + '/CloudCodeAcademyCert.png';

    imageCampApexProjects = PNGS + '/CampApex_Projects.png';
    imageCampApexProjectEventCloud = PNGS + '/CampApex_Project_EventCloud.png';
    imageCampApexProjectGreenGuardian = PNGS + '/CampApex_Project_GreenGuardian.png';

    imageCampApexCourseApexFundamentals = PNGS + '/CampApex_Course_ApexFundamentals.png';
    imageCampApexCourseDeepDive = PNGS + '/CampApex_Course_DeepDive.png';
    imageCampApexCourseOOP = PNGS + '/CampApex_Course_OOP.png';
    imageCampApexCourseSOQL = PNGS + '/CampApex_Course_SOQL.png';
    imageCampApexCourseDML = PNGS + '/CampApex_Course_DML.png';

    imageApexSandbox = PNGS + '/ApexSandbox.png';

    imageDiploma2016 = JPEGS + '/diploma2016.jpeg';
    imageDiploma2015 = JPEGS + '/diploma2015.jpeg';

    scrollBackToTopButton;

    collapsibleHeading;

    collapsibleContent;

    renderedCallback() {
        this.scrollBackToTopButton = this.template.querySelector('.back-to-top');

        this.collapsibleHeading = this.template.querySelectorAll('.collapsible-heading');

        window.onscroll = () => {this.showOrHideButton()};

        this.collapsibleListener();
    }

    showOrHideButton() {
        if (document.body.scrollTop > 600 || document.documentElement.scrollTop > 600) {
            this.scrollBackToTopButton.style.display = 'block';
        } else {
            this.scrollBackToTopButton.style.display = 'none';
        }
    }

    scrollBackToTop() {
        const SCROLL_OPTIONS = {
            top: 0,
            left: 0,
            behavior: 'smooth'
        }

        window.scrollTo(SCROLL_OPTIONS);
    }

    collapsibleListener() {
        for (let i = 0; i < this.collapsibleHeading.length; i++) {
            this.collapsibleHeading[i].addEventListener('click', this.handleCollapsibleListener);
        }
    }

    handleCollapsibleListener() {
        this.classList.toggle('not-active');

        this.collapsibleContent = this.nextElementSibling;

        if (this.collapsibleContent.style.maxHeight === '0px') {
            this.collapsibleContent.style.maxHeight = this.collapsibleContent.scrollHeight + 'px';
        } else {
            this.collapsibleContent.style.maxHeight = '0px';
        }
    }

    collapseAll() {
        for (let i = 0; i < this.collapsibleHeading.length; i++) {
            this.collapsibleHeading[i].classList.add('not-active');

            this.collapsibleContent = this.collapsibleHeading[i].nextElementSibling;

            this.collapsibleContent.style.maxHeight = '0px';
        }
    }

    expandAll() {
        for (let i = 0; i < this.collapsibleHeading.length; i++) {
            this.collapsibleHeading[i].classList.remove('not-active');

            this.collapsibleContent = this.collapsibleHeading[i].nextElementSibling;

            this.collapsibleContent.style.maxHeight = this.collapsibleContent.scrollHeight + 'px';
        }
    }
}