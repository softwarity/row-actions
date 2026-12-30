import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, DebugElement, provideZonelessChangeDetection, ChangeDetectionStrategy } from '@angular/core';
import { By } from '@angular/platform-browser';
import { RowActionsDirective } from './row-actions.component';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

// Test host component that simulates a mat-table row
@Component({
  template: `
    <mat-table [dataSource]="dataSource">
      <ng-container matColumnDef="name">
        <mat-header-cell *matHeaderCellDef>Name</mat-header-cell>
        <mat-cell *matCellDef="let element">
          {{ element.name }}
          <span rowActions [disabled]="disabled">
            <button matIconButton class="test-button">
              <mat-icon>edit</mat-icon>
            </button>
          </span>
        </mat-cell>
      </ng-container>
      <mat-header-row *matHeaderRowDef="['name']"></mat-header-row>
      <mat-row *matRowDef="let row; columns: ['name'];"></mat-row>
    </mat-table>
  `,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    RowActionsDirective
  ]
})
class TestHostComponent {
  dataSource = [{ name: 'Test User' }];
  disabled = false;
}

// Test host component with row-actions as first child (left position)
@Component({
  template: `
    <mat-table [dataSource]="dataSource">
      <ng-container matColumnDef="name">
        <mat-header-cell *matHeaderCellDef>Name</mat-header-cell>
        <mat-cell *matCellDef="let element">
          <span rowActions>
            <button matIconButton class="test-button">
              <mat-icon>edit</mat-icon>
            </button>
          </span>
          {{ element.name }}
        </mat-cell>
      </ng-container>
      <mat-header-row *matHeaderRowDef="['name']"></mat-header-row>
      <mat-row *matRowDef="let row; columns: ['name'];"></mat-row>
    </mat-table>
  `,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    RowActionsDirective
  ]
})
class TestHostLeftComponent {
  dataSource = [{ name: 'Test User' }];
}

// Test host component with multiple rows
@Component({
  template: `
    <mat-table [dataSource]="dataSource">
      <ng-container matColumnDef="name">
        <mat-header-cell *matHeaderCellDef>Name</mat-header-cell>
        <mat-cell *matCellDef="let element">
          {{ element.name }}
          <span rowActions>
            <button matIconButton class="test-button">
              <mat-icon>edit</mat-icon>
            </button>
          </span>
        </mat-cell>
      </ng-container>
      <mat-header-row *matHeaderRowDef="['name']"></mat-header-row>
      <mat-row *matRowDef="let row; columns: ['name'];"></mat-row>
    </mat-table>
  `,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    RowActionsDirective
  ]
})
class TestHostMultipleRowsComponent {
  dataSource = [
    { name: 'User 1' },
    { name: 'User 2' },
    { name: 'User 3' }
  ];
}

// Test host component using native table syntax
@Component({
  template: `
    <table mat-table [dataSource]="dataSource">
      <ng-container matColumnDef="name">
        <th mat-header-cell *matHeaderCellDef>Name</th>
        <td mat-cell *matCellDef="let element">
          {{ element.name }}
          <span rowActions>
            <button matIconButton class="test-button">
              <mat-icon>edit</mat-icon>
            </button>
          </span>
        </td>
      </ng-container>
      <tr mat-header-row *matHeaderRowDef="['name']"></tr>
      <tr mat-row *matRowDef="let row; columns: ['name'];"></tr>
    </table>
  `,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    RowActionsDirective
  ]
})
class TestHostNativeTableComponent {
  dataSource = [{ name: 'Test User' }];
}

// Test host component using native table syntax with left position
@Component({
  template: `
    <table mat-table [dataSource]="dataSource">
      <ng-container matColumnDef="name">
        <th mat-header-cell *matHeaderCellDef>Name</th>
        <td mat-cell *matCellDef="let element">
          <span rowActions>
            <button matIconButton class="test-button">
              <mat-icon>edit</mat-icon>
            </button>
          </span>
          {{ element.name }}
        </td>
      </ng-container>
      <tr mat-header-row *matHeaderRowDef="['name']"></tr>
      <tr mat-row *matRowDef="let row; columns: ['name'];"></tr>
    </table>
  `,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    RowActionsDirective
  ]
})
class TestHostNativeTableLeftComponent {
  dataSource = [{ name: 'Test User' }];
}

// Helper function to wait for setTimeout in zoneless mode
function waitForTimeout(ms = 0): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Helper function to properly initialize component with host bindings
async function initializeFixture<T>(fixture: ComponentFixture<T>): Promise<void> {
  fixture.detectChanges();
  await fixture.whenStable();
  // Wait for setTimeout in ngAfterViewInit
  await waitForTimeout(10);
  fixture.detectChanges();
}

describe('RowActionsDirective', () => {
  describe('Basic functionality', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let hostComponent: TestHostComponent;
    let rowActionDebugElement: DebugElement;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      fixture = TestBed.createComponent(TestHostComponent);
      hostComponent = fixture.componentInstance;
      await initializeFixture(fixture);

      rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
    });

    it('should create', () => {
      expect(rowActionDebugElement).toBeTruthy();
    });

    it('should be hidden when disabled', async () => {
      // Create a new fixture with disabled=true from the start
      await TestBed.resetTestingModule();
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const disabledFixture = TestBed.createComponent(TestHostComponent);
      disabledFixture.componentInstance.disabled = true;
      await initializeFixture(disabledFixture);

      const rowAction = disabledFixture.debugElement.query(By.directive(RowActionsDirective));
      // When disabled, the overlay origin span should not be rendered
      const overlayOrigin = rowAction.query(By.css('[cdkOverlayOrigin]'));
      expect(overlayOrigin).toBeNull();
    });

    it('should be visible when not disabled', async () => {
      hostComponent.disabled = false;
      fixture.detectChanges();
      await fixture.whenStable();

      // The directive should be present and have the overlay origin span
      const overlayOrigin = rowActionDebugElement.query(By.css('[cdkOverlayOrigin]'));
      expect(overlayOrigin).toBeTruthy();
    });

    it('should have closed state initially', () => {
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      expect(component.open$.getValue()).toBe(false);
    });
  });

  describe('Position detection', () => {
    it('should detect right position when row-actions is last child', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;

      expect(component.position).toBe('right');
    });

    it('should detect left position when row-actions is first child', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostLeftComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostLeftComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;

      expect(component.position).toBe('left');
    });
  });

  describe('Mouse interactions', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let rowActionDebugElement: DebugElement;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
    });

    it('should open on mousemove on mat-row', async () => {
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));

      expect(component.open$.getValue()).toBe(false);

      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY (50ms) + buffer
      fixture.detectChanges();

      expect(component.open$.getValue()).toBe(true);
    });

    it('should close when mouse leaves row bounds', async () => {
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));

      // Open first
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      fixture.detectChanges();
      expect(component.open$.getValue()).toBe(true);

      // Simulate mouse move outside bounds
      const mouseMoveEvent = new MouseEvent('mousemove', {
        clientX: -100,
        clientY: -100
      });
      document.dispatchEvent(mouseMoveEvent);
      await waitForTimeout(100); // Wait for CLOSE_DELAY
      fixture.detectChanges();

      expect(component.open$.getValue()).toBe(false);
    });

    it('should close programmatically with close()', async () => {
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));

      // Open first
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      fixture.detectChanges();
      expect(component.open$.getValue()).toBe(true);

      component.close();
      fixture.detectChanges();

      expect(component.open$.getValue()).toBe(false);
    });

    it('close() should cancel a pending open', async () => {
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));

      // Schedule an open (OPEN_DELAY not yet elapsed), then close before it fires
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      component.close();
      await waitForTimeout(100); // Longer than OPEN_DELAY
      fixture.detectChanges();

      expect(component.open$.getValue()).toBe(false);
    });

    it('should close on row click by default (closeOnClick)', async () => {
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));

      // Open first
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      fixture.detectChanges();
      expect(component.open$.getValue()).toBe(true);

      matRow.nativeElement.dispatchEvent(new MouseEvent('click'));
      fixture.detectChanges();

      expect(component.open$.getValue()).toBe(false);
    });

    it('should close on scroll', async () => {
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));

      // Open first
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      fixture.detectChanges();
      expect(component.open$.getValue()).toBe(true);

      // A scroll on any element reaches the document in the capture phase
      matRow.nativeElement.dispatchEvent(new Event('scroll', { bubbles: false }));
      fixture.detectChanges();

      expect(component.open$.getValue()).toBe(false);
    });

    it('should not react to scroll once closed', async () => {
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));
      const closeAllSpy = vi.spyOn(RowActionsDirective, 'closeAll');

      // Open then close, which must detach the scroll listener
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      component.close();
      fixture.detectChanges();

      matRow.nativeElement.dispatchEvent(new Event('scroll', { bubbles: false }));

      expect(closeAllSpy).not.toHaveBeenCalled();
      closeAllSpy.mockRestore();
    });

    it('closeAll() should close every open toolbar', async () => {
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));

      // Open first
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      fixture.detectChanges();
      expect(component.open$.getValue()).toBe(true);

      RowActionsDirective.closeAll();
      fixture.detectChanges();

      expect(component.open$.getValue()).toBe(false);
    });
  });

  describe('Animation settings', () => {
    it('should have animation enabled by default', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;

      expect(component.animatedFrom).toBe('right');
    });
  });

  describe('Overlay positioning', () => {
    it('should have end overlay position for right-positioned component', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;

      expect(component.overlayPositions[0].originX).toBe('end');
      expect(component.overlayPositions[0].overlayX).toBe('end');
    });

    it('should have start overlay position for left-positioned component', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostLeftComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostLeftComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;

      expect(component.overlayPositions[0].originX).toBe('start');
      expect(component.overlayPositions[0].overlayX).toBe('start');
    });
  });

  describe('Cleanup on destroy', () => {
    it('should complete open$ subject on destroy', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;

      let completed = false;
      component.open$.subscribe({
        complete: () => completed = true
      });

      fixture.destroy();

      expect(completed).toBe(true);
    });
  });

  describe('Content projection', () => {
    it('should project buttons into toolbar', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      const matRow = fixture.debugElement.query(By.css('mat-row'));
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      fixture.detectChanges();
      await waitForTimeout(300); // Wait for animation
      fixture.detectChanges();

      // The button should be projected
      const projectedButton = document.querySelector('.test-button');
      expect(projectedButton).toBeTruthy();
    });
  });

  describe('Multiple rows behavior', () => {
    it('should create row-actions for each row', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostMultipleRowsComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostMultipleRowsComponent);
      await initializeFixture(fixture);

      const rowActionElements = fixture.debugElement.queryAll(By.directive(RowActionsDirective));
      expect(rowActionElements.length).toBe(3);
    });

    it('should only open row-actions for the hovered row', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostMultipleRowsComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostMultipleRowsComponent);
      await initializeFixture(fixture);

      const rowActionElements = fixture.debugElement.queryAll(By.directive(RowActionsDirective));
      const matRows = fixture.debugElement.queryAll(By.css('mat-row'));

      // Hover on the second row
      matRows[1].nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      fixture.detectChanges();

      // Only the second row-actions should be open
      const component0 = rowActionElements[0].componentInstance as RowActionsDirective;
      const component1 = rowActionElements[1].componentInstance as RowActionsDirective;
      const component2 = rowActionElements[2].componentInstance as RowActionsDirective;

      expect(component0.open$.getValue()).toBe(false);
      expect(component1.open$.getValue()).toBe(true);
      expect(component2.open$.getValue()).toBe(false);
    });

    it('should close previous row-actions when hovering another row', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostMultipleRowsComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostMultipleRowsComponent);
      await initializeFixture(fixture);

      const rowActionElements = fixture.debugElement.queryAll(By.directive(RowActionsDirective));
      const matRows = fixture.debugElement.queryAll(By.css('mat-row'));

      // Hover on the first row
      matRows[0].nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      fixture.detectChanges();

      const component0 = rowActionElements[0].componentInstance as RowActionsDirective;
      const component1 = rowActionElements[1].componentInstance as RowActionsDirective;

      expect(component0.open$.getValue()).toBe(true);

      // Now hover on the second row - this should cancel row 0 and open row 1
      matRows[1].nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      fixture.detectChanges();

      expect(component0.open$.getValue()).toBe(false);
      expect(component1.open$.getValue()).toBe(true);
    });
  });

  describe('Vertical alignment', () => {
    it('should set toolbar height to match cell height on hover', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));

      // Initial height
      expect(component.heightToolbar).toBe('48px');

      // Hover to trigger height calculation
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100); // Wait for OPEN_DELAY
      fixture.detectChanges();

      // Height should be set (value depends on actual cell height in test environment)
      expect(component.heightToolbar).toBeTruthy();
    });

    it('should have center alignment for overlay', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;

      // Overlay should be aligned to center
      expect(component.overlayPositions[0].originY).toBe('center');
      expect(component.overlayPositions[0].overlayY).toBe('center');
    });
  });

  describe('Debounce behavior', () => {
    it('should not open immediately on mousemove', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));

      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      // Check immediately - should NOT be open yet
      expect(component.open$.getValue()).toBe(false);

      // Wait for debounce
      await waitForTimeout(100);
      fixture.detectChanges();
      expect(component.open$.getValue()).toBe(true);
    });

    it('should cancel open if entering another row before delay', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostMultipleRowsComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostMultipleRowsComponent);
      await initializeFixture(fixture);

      const rowActionElements = fixture.debugElement.queryAll(By.directive(RowActionsDirective));
      const matRows = fixture.debugElement.queryAll(By.css('mat-row'));

      const component0 = rowActionElements[0].componentInstance as RowActionsDirective;

      // Start hover on row 0
      matRows[0].nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(10); // Less than OPEN_DELAY

      // Move to row 1 before row 0 opens - this cancels row 0's pending open
      matRows[1].nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100);
      fixture.detectChanges();

      // Row 0 should never have opened
      expect(component0.open$.getValue()).toBe(false);
    });

    it('should cancel pending close if mouse re-enters row', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;
      const matRow = fixture.debugElement.query(By.css('mat-row'));

      // Open toolbar
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100);
      fixture.detectChanges();
      expect(component.open$.getValue()).toBe(true);

      // Start leaving (triggers close timeout)
      document.dispatchEvent(new MouseEvent('mousemove', { clientX: -100, clientY: -100 }));
      await waitForTimeout(10); // Less than CLOSE_DELAY

      // Re-enter row before close completes
      matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100);
      fixture.detectChanges();

      // Should still be open
      expect(component.open$.getValue()).toBe(true);
    });
  });

  describe('Instance management', () => {
    it('should cancel pending opens on other rows when entering a new row', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostMultipleRowsComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostMultipleRowsComponent);
      await initializeFixture(fixture);

      const rowActionElements = fixture.debugElement.queryAll(By.directive(RowActionsDirective));
      const matRows = fixture.debugElement.queryAll(By.css('mat-row'));

      const component0 = rowActionElements[0].componentInstance as RowActionsDirective;
      const component1 = rowActionElements[1].componentInstance as RowActionsDirective;

      // Start hover on row 0
      matRows[0].nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(10); // Not enough time to open

      // Move to row 1 before row 0 opens
      matRows[1].nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100);
      fixture.detectChanges();

      // Row 0 should never have opened, row 1 should be open
      expect(component0.open$.getValue()).toBe(false);
      expect(component1.open$.getValue()).toBe(true);
    });

    it('should immediately close other rows when opening a new one', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostMultipleRowsComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostMultipleRowsComponent);
      await initializeFixture(fixture);

      const rowActionElements = fixture.debugElement.queryAll(By.directive(RowActionsDirective));
      const matRows = fixture.debugElement.queryAll(By.css('mat-row'));

      const component0 = rowActionElements[0].componentInstance as RowActionsDirective;
      const component1 = rowActionElements[1].componentInstance as RowActionsDirective;

      // Open row 0
      matRows[0].nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      await waitForTimeout(100);
      fixture.detectChanges();
      expect(component0.open$.getValue()).toBe(true);

      // Move to row 1 - row 0 should close immediately
      matRows[1].nativeElement.dispatchEvent(new MouseEvent('mousemove'));
      fixture.detectChanges();

      // Row 0 should be closed immediately (no debounce for cross-row close)
      expect(component0.open$.getValue()).toBe(false);

      await waitForTimeout(100);
      fixture.detectChanges();
      expect(component1.open$.getValue()).toBe(true);
    });
  });

  describe('Horizontal alignment', () => {
    it('should have negative margin-right for right-positioned component', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;

      // Should have flex-grow: 1 to push to the right edge
      expect(component.flexGrow).toBe(1);
      // marginRight should be negative (to compensate cell padding)
      expect(component.marginRight).toBeLessThanOrEqual(0);
    });

    it('should have negative left offset for left-positioned component', async () => {
      await TestBed.configureTestingModule({
        imports: [TestHostLeftComponent],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();

      const fixture = TestBed.createComponent(TestHostLeftComponent);
      await initializeFixture(fixture);

      const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
      const component = rowActionDebugElement.componentInstance as RowActionsDirective;

      // Should have flex-grow: 0
      expect(component.flexGrow).toBe(0);
      // left should be negative (to compensate cell padding)
      expect(component.left).toBeLessThanOrEqual(0);
    });
  });

  describe('Table mode detection', () => {
    describe('Component table mode (mat-table)', () => {
      it('should detect component table mode', async () => {
        await TestBed.configureTestingModule({
          imports: [TestHostComponent],
          providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(TestHostComponent);
        await initializeFixture(fixture);

        const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
        const component = rowActionDebugElement.componentInstance as RowActionsDirective;

        // In component mode, offsetY should be 0 (no adjustment needed)
        expect(component.offsetY).toBe(0);
      });

      it('should have offsetY = 0 after opening in component mode', async () => {
        await TestBed.configureTestingModule({
          imports: [TestHostComponent],
          providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(TestHostComponent);
        await initializeFixture(fixture);

        const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
        const component = rowActionDebugElement.componentInstance as RowActionsDirective;
        const matRow = fixture.debugElement.query(By.css('mat-row'));

        // Open toolbar
        matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
        await waitForTimeout(100);
        fixture.detectChanges();

        expect(component.open$.getValue()).toBe(true);
        expect(component.offsetY).toBe(0);
      });
    });

    describe('Native table mode (table mat-table)', () => {
      it('should detect native table mode', async () => {
        await TestBed.configureTestingModule({
          imports: [TestHostNativeTableComponent],
          providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(TestHostNativeTableComponent);
        await initializeFixture(fixture);

        const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
        const component = rowActionDebugElement.componentInstance as RowActionsDirective;
        const matRow = fixture.debugElement.query(By.css('tr[mat-row]'));

        // Open toolbar to trigger offsetY calculation
        matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
        await waitForTimeout(100);
        fixture.detectChanges();

        expect(component.open$.getValue()).toBe(true);
        // In native mode, offsetY is calculated to center the overlay
        // The exact value depends on the layout, but it should be set
        expect(component.offsetY).toBeDefined();
      });

      it('should open on mousemove on native tr[mat-row]', async () => {
        await TestBed.configureTestingModule({
          imports: [TestHostNativeTableComponent],
          providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(TestHostNativeTableComponent);
        await initializeFixture(fixture);

        const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
        const component = rowActionDebugElement.componentInstance as RowActionsDirective;
        const matRow = fixture.debugElement.query(By.css('tr[mat-row]'));

        expect(component.open$.getValue()).toBe(false);

        matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
        await waitForTimeout(100);
        fixture.detectChanges();

        expect(component.open$.getValue()).toBe(true);
      });

      it('should detect right position in native table', async () => {
        await TestBed.configureTestingModule({
          imports: [TestHostNativeTableComponent],
          providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(TestHostNativeTableComponent);
        await initializeFixture(fixture);

        const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
        const component = rowActionDebugElement.componentInstance as RowActionsDirective;

        expect(component.position).toBe('right');
      });

      it('should detect left position in native table', async () => {
        await TestBed.configureTestingModule({
          imports: [TestHostNativeTableLeftComponent],
          providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(TestHostNativeTableLeftComponent);
        await initializeFixture(fixture);

        const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
        const component = rowActionDebugElement.componentInstance as RowActionsDirective;

        expect(component.position).toBe('left');
      });

      it('should use row height for toolbar in native mode', async () => {
        await TestBed.configureTestingModule({
          imports: [TestHostNativeTableComponent],
          providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(TestHostNativeTableComponent);
        await initializeFixture(fixture);

        const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
        const component = rowActionDebugElement.componentInstance as RowActionsDirective;
        const matRow = fixture.debugElement.query(By.css('tr[mat-row]'));

        // Open toolbar
        matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
        await waitForTimeout(100);
        fixture.detectChanges();

        // heightToolbar should be set based on row height
        expect(component.heightToolbar).toBeTruthy();
        expect(component.heightToolbar).toMatch(/^\d+px$/);
      });

      it('should close when mouse leaves row bounds in native mode', async () => {
        await TestBed.configureTestingModule({
          imports: [TestHostNativeTableComponent],
          providers: [provideZonelessChangeDetection()]
        }).compileComponents();

        const fixture = TestBed.createComponent(TestHostNativeTableComponent);
        await initializeFixture(fixture);

        const rowActionDebugElement = fixture.debugElement.query(By.directive(RowActionsDirective));
        const component = rowActionDebugElement.componentInstance as RowActionsDirective;
        const matRow = fixture.debugElement.query(By.css('tr[mat-row]'));

        // Open first
        matRow.nativeElement.dispatchEvent(new MouseEvent('mousemove'));
        await waitForTimeout(100);
        fixture.detectChanges();
        expect(component.open$.getValue()).toBe(true);

        // Simulate mouse move outside bounds
        const mouseMoveEvent = new MouseEvent('mousemove', {
          clientX: -100,
          clientY: -100
        });
        document.dispatchEvent(mouseMoveEvent);
        await waitForTimeout(100);
        fixture.detectChanges();

        expect(component.open$.getValue()).toBe(false);
      });
    });
  });
});
