import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HelloWorldComponent } from './hello-world.component';

describe('HelloWorldComponent', () => {
  let fixture: ComponentFixture<HelloWorldComponent>;
  let component: HelloWorldComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelloWorldComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HelloWorldComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('todayDate', 'Monday, April 20, 2026');
    fixture.detectChanges();
  });

  it('creates', () => {
    expect(component).toBeTruthy();
  });

  describe('inputs', () => {
    it('renders the provided todayDate', () => {
      const el = fixture.debugElement.query(By.css('.hello-world__date')).nativeElement;
      expect(el.textContent).toContain('Monday, April 20, 2026');
    });

    it('reflects updates to todayDate', () => {
      fixture.componentRef.setInput('todayDate', 'Tuesday, April 21, 2026');
      fixture.detectChanges();

      const el = fixture.debugElement.query(By.css('.hello-world__date')).nativeElement;
      expect(el.textContent).toContain('Tuesday, April 21, 2026');
    });
  });

  describe('outputs', () => {
    it('emits updateTime with the current time as an ISO string when the button is clicked', () => {
      jasmine.clock().install();
      jasmine.clock().mockDate(new Date('2026-04-20T18:00:00.000Z'));

      try {
        const emitSpy = spyOn(component.updateTime, 'emit');
        const button = fixture.debugElement.query(By.css('button')).nativeElement as HTMLButtonElement;

        button.click();

        expect(emitSpy).toHaveBeenCalledOnceWith('2026-04-20T18:00:00.000Z');
      } finally {
        jasmine.clock().uninstall();
      }
    });
  });

  describe('template', () => {
    it('renders a heading, the date line, and an update button', () => {
      expect(fixture.debugElement.query(By.css('h2')).nativeElement.textContent).toContain('Hello, world');
      expect(fixture.debugElement.query(By.css('.hello-world__date'))).not.toBeNull();
      expect(fixture.debugElement.query(By.css('button')).nativeElement.textContent).toContain('Update time');
    });
  });
});
