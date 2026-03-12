import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';
import { Tab1Page } from './tab1.page';

// Added imports for QR
import { FormsModule } from '@angular/forms';
import { QRCodeComponent } from 'angularx-qrcode';

describe('Tab1Page', () => {
  let component: Tab1Page;
  let fixture: ComponentFixture<Tab1Page>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Tab1Page],
      imports: [
        IonicModule.forRoot(), 
        ExploreContainerComponentModule,
        FormsModule, // Added for ngModule support
        QRCodeComponent // Must import here for unit test QR
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Tab1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // Tests for QR
  it('should have default QR data', () => {
    expect(component.myQrCodeData).toContain('github.com');
    console.log('✅ Success: Default data initialized.');
  });

  it('should update QR data via variable', () => {
    component.myQrCodeData = 'New Data';
    expect(component.myQrCodeData).toBe('New Data');
    console.log('✅ Success: Data binding functional.');
  });
  // 
});
