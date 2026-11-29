import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HobbiesInterests } from './hobbies-interests';

describe('HobbiesInterests', () => {
  let component: HobbiesInterests;
  let fixture: ComponentFixture<HobbiesInterests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HobbiesInterests],
    }).compileComponents();

    fixture = TestBed.createComponent(HobbiesInterests);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
