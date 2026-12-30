import { Point } from '../../Point';
import type {
  InitializationLayoutContext,
  LayoutStrategyResult,
  StrictLayoutContext,
} from '../types';
import { LayoutStrategy } from './LayoutStrategy';
import { classRegistry } from '../../ClassRegistry';
import type { FabricObject } from '../../shapes/Object/FabricObject';
import { LAYOUT_TYPE_IMPERATIVE } from '../constants';
import { givenOrCalculated } from '../calc';

/**
 * Layout will keep target's initial size.
 */
export class FixedLayout extends LayoutStrategy {
  static readonly type = 'fixed';

  /**
   * @override respect target's initial size
   */
  getInitialSize(
    { target }: StrictLayoutContext & InitializationLayoutContext,
    { size }: Pick<LayoutStrategyResult, 'center' | 'size'>,
  ): Point {
    return new Point(
      givenOrCalculated(target.width, size.x),
      givenOrCalculated(target.height, size.y),
    );
  }

  calcBoundingBox(objects: FabricObject[], context: StrictLayoutContext) {
    if (
      context.type !== LAYOUT_TYPE_IMPERATIVE ||
      context.overrides ||
      objects.length === 0
    ) {
      return super.calcBoundingBox(objects, context);
    }

    const { target } = context;
    const { width, height } = target;
    if (width && height) {
      return {
        center: target.getRelativeCenterPoint(),
        size: new Point(width, height),
      };
    }

    const result = super.calcBoundingBox(objects, context);
    if (!result) {
      return;
    }
    // Use the content center until both dimensions have been established,
    // as with an initially empty group laid out for the first time.
    return {
      ...result,
      size: new Point(
        givenOrCalculated(width, result.size.x),
        givenOrCalculated(height, result.size.y),
      ),
    };
  }
}

classRegistry.setClass(FixedLayout);
