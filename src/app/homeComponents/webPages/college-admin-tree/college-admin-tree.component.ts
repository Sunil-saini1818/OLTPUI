import { Component } from '@angular/core';

@Component({
  selector: 'app-college-admin-tree',
  templateUrl: './college-admin-tree.component.html',
  styleUrls: ['./college-admin-tree.component.css']
})
export class CollegeAdminTreeComponent {

  instituteMenus = [
    {
      title: 'Create College Area',
      route: '/homeMainConsole/core/createbuiltarea'
    },
    {
      title: 'Create Blocks',
      route: '/homeMainConsole/core/createblock'
    },
    {
      title: 'Create Rooms',
      route: '/homeMainConsole/core/roomtype'
    },
    {
      title: 'Create Area',
      route: '/homeMainConsole/core/createarea'
    },
    {
      title: 'Master Plan',
      route: '/homeMainConsole/core/viewMasterPlan'
    }
  ];

}
