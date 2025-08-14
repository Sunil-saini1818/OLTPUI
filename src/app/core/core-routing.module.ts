import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoreComponent } from './core.component';
import { CreateAreaComponent } from './components/create-area/create-area.component';
import { CreatebuiltupareaComponent } from './components/createbuiltuparea/createbuiltuparea.component';
import { CreateblockComponent } from './components/createblock/createblock.component';
import { RoomtypeComponent } from './components/roomtype/roomtype.component';

const routes: Routes = [{ path: '', component: CoreComponent },
  { path: 'createarea', component: CreateAreaComponent },
  { path: 'createbuiltarea', component: CreatebuiltupareaComponent },
  { path: 'createblock', component: CreateblockComponent },
    { path: 'roomtype', component: RoomtypeComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoreRoutingModule { }
