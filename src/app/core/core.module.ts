import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { CoreRoutingModule } from './core-routing.module';
import { CoreComponent } from './core.component';
import { CreateAreaComponent } from './components/create-area/create-area.component';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { CreatebuiltupareaComponent } from './components/createbuiltuparea/createbuiltuparea.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { CreateblockComponent } from './components/createblock/createblock.component';
import { MatSelectModule } from '@angular/material/select';
import { HttpClientModule } from '@angular/common/http';
import { RoomtypeComponent } from './components/roomtype/roomtype.component';


@NgModule({
  declarations: [
    CoreComponent,
    CreateAreaComponent,
    CreatebuiltupareaComponent,
    CreateblockComponent,
    RoomtypeComponent
  ],
  imports: [
    CommonModule,
    CoreRoutingModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule,
    HttpClientModule,
    MatIconModule,
    MatSelectModule ,
    MatDatepickerModule ,
    MatNativeDateModule,
    MatTabsModule,
    MatTableModule
  ]
})
export class CoreModule { }
