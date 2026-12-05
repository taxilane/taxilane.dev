# Spec Delta

## ADDED Requirements

### Requirement: Taxiing planes on the centerline dividers
Each centerline divider between the landing's sections SHALL show a small top-view airplane on the line that advances along it as the divider crosses the viewport, alternating direction between consecutive dividers, without JavaScript and without making the page scroll sideways.

#### Scenario: Plane advances with scroll
- **WHEN** a visitor scrolls a divider from the bottom of the viewport towards the top in a browser that supports scroll-driven animations
- **THEN** the divider's plane moves from one end of the line towards the other, in the direction opposite to the previous divider's plane

#### Scenario: Still plane without support or with reduced motion
- **WHEN** the browser doesn't support scroll-driven animations, or the visitor prefers reduced motion
- **THEN** each plane stays still on its line and nothing else on the page changes

## MODIFIED Requirements

### Requirement: Shared theme in light and dark mode
The landing SHALL follow the same theme choice as the documentation (light, dark or system, remembered across pages) and use only theme colors that keep text readable in both modes. In light mode, the signage yellow SHALL be shown as a surface or stroke only with a thin dark edge, and accent text SHALL be dark rather than yellow.

#### Scenario: Theme carried from the docs
- **WHEN** a visitor picks light mode in the documentation and goes back to the landing
- **THEN** the landing is shown in light mode

#### Scenario: Edged yellow in light mode
- **WHEN** a page is shown in light mode
- **THEN** the mark, buttons, dividers and other yellow surfaces show the signage yellow with a dark edge, and links are dark text with a yellow underline
