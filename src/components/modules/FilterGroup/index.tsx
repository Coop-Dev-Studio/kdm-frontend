// Types & Interfaces
import type {
  CatalogFilters,
  ColorId,
  ProductCategory,
  SizeId,
  StyleSlug,
} from '@/types/catalog';

// Styles
import styles from './styles.module.scss';

// Utils
import { PRICE_MAX, PRICE_MIN } from '@/lib/catalog';

// Config / Content
import {
  categoryOptions,
  colorOptions,
  sizeOptions,
  styles as styleOptions,
} from '@/mocks/catalog';

// Components
import Button from '@/components/common/Button';
import Checkbox from '@/components/common/Checkbox';
import Range from '@/components/common/Range';

interface FilterGroupProps {
  value: CatalogFilters;
  onChange: (next: CatalogFilters) => void;
  onApply: () => void;
}

function toggle<T>(list: T[], item: T) {
  return list.includes(item)
    ? list.filter((entry) => entry !== item)
    : [...list, item];
}

function FilterGroup(props: FilterGroupProps) {
  const { value, onChange, onApply } = props;

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        onApply();
      }}
    >
      <h2>Фильтры</h2>
      <fieldset>
        <legend>Категория</legend>
        {categoryOptions.map((option) => (
          <Checkbox
            key={option.id}
            label={option.label}
            checked={value.categories.includes(option.id)}
            onChange={() =>
              onChange({
                ...value,
                categories: toggle<ProductCategory>(
                  value.categories,
                  option.id,
                ),
              })
            }
          />
        ))}
      </fieldset>
      <fieldset>
        <legend>Цена</legend>
        <Range
          min={PRICE_MIN}
          max={PRICE_MAX}
          valueMin={value.priceMin}
          valueMax={value.priceMax}
          onChange={(next) =>
            onChange({ ...value, priceMin: next.min, priceMax: next.max })
          }
        />
      </fieldset>
      <fieldset>
        <legend>Цвет</legend>
        <div className={styles.colors}>
          {colorOptions.map((option) => (
            <label key={option.id}>
              <input
                type='checkbox'
                checked={value.colors.includes(option.id)}
                aria-label={option.label}
                onChange={() =>
                  onChange({
                    ...value,
                    colors: toggle<ColorId>(value.colors, option.id),
                  })
                }
              />
              <span style={{ background: option.hex }} />
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Размер</legend>
        <div className={styles.sizes}>
          {sizeOptions.map((option) => (
            <label key={option.id}>
              <input
                type='checkbox'
                checked={value.sizes.includes(option.id)}
                onChange={() =>
                  onChange({
                    ...value,
                    sizes: toggle<SizeId>(value.sizes, option.id),
                  })
                }
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Стиль</legend>
        {styleOptions.map((option) => (
          <Checkbox
            key={option.slug}
            label={option.name}
            checked={value.styles.includes(option.slug)}
            onChange={() =>
              onChange({
                ...value,
                styles: toggle<StyleSlug>(value.styles, option.slug),
              })
            }
          />
        ))}
      </fieldset>
      <Button type='submit'>Применить</Button>
    </form>
  );
}

export default FilterGroup;
