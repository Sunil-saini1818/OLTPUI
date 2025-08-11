import { Component } from '@angular/core';

interface Notice {
  title: string;
  // other fields as needed
}

interface PastNoticeType {
  type: string;
  headerText: string;
  visible: boolean;
  notices: Notice[];
}

@Component({
  selector: 'app-notices',
  templateUrl: './notices.component.html',
  styleUrls: ['./notices.component.css']
})
export class NoticesComponent {

  addNoticeText = 'Add Notice'; // can be localized
  createNotice = true; // equivalent to #{loginSessionCommon.createNotice}

  currentNotices: Notice[] = [
    { title: 'Current Notice 1' },
    { title: 'Current Notice 2' }
    // populate from API or service
  ];

  pastNoticesOpen = false;

  // This would be populated from backend data, corresponding to n0, n2, n3...n11
  pastNoticesTypes: PastNoticeType[] = [
    {
      type: 'n0',
      headerText: 'Past Notices Type 0',
      visible: true,
      notices: [{ title: 'Past Notice 0-1' }, { title: 'Past Notice 0-2' }]
    },
    {
      type: 'n2',
      headerText: 'Past Notices Type 2',
      visible: true,
      notices: [{ title: 'Past Notice 2-1' }]
    }
    // Add other types similarly
  ];

  togglePastNotices() {
    this.pastNoticesOpen = !this.pastNoticesOpen;
  }

  doAction1(notice: Notice) {
    console.log('Action on current notice:', notice);
    // Implement action equivalent to #{pc_Right.doActionAction1}
  }

  handlePastNoticeAction(notice: Notice, type: string) {
    console.log(`Action on past notice type ${type}:`, notice);
    // Map type to corresponding action method, e.g., pc_Right.doAction0Action for n0, etc.
  }
}
