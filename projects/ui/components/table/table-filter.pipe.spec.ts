import { TableFilterPipe } from './table-filter.pipe';

describe('TableFilterPipe', () => {
  let pipe;

  beforeEach(() => {
    pipe = new TableFilterPipe();
  });

  it('should filter data by `filtered` key defaultly', () => {
    const data = [
      {
        name: 'a',
        filtered: true,
      },
      {
        name: 'b',
        filtered: false,
      },
    ];
    const transformed = pipe.transform(data);
    expect(transformed.length).toBe(1);
    expect(transformed[0].name).toBe('b');
  });

  it('should not filter data without `filtered` key', () => {
    const data = [
      {
        name: 'a',
      },
    ];
    const transformed = pipe.transform(data);
    expect(transformed.length).toBe(1);
    expect(transformed[0].name).toBe('a');
  });

  it('should accept an optional argument to assign filter key', () => {
    const data = [
      {
        name: 'a',
        omit: true,
      },
      {
        name: 'b',
        omit: false,
      },
    ];
    const transformed = pipe.transform(data, 'omit');
    expect(transformed.length).toBe(1);
    expect(transformed[0].name).toBe('b');
  });
});
