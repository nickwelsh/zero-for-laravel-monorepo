<?php

declare(strict_types=1);

use Illuminate\Foundation\Application;

it('runs the package test harness on a patched Laravel release', function (): void {
    $minimum = str_starts_with(Application::VERSION, '12.') ? '12.77.0' : '13.46.0';

    expect(version_compare(Application::VERSION, $minimum, '>='))->toBeTrue();
});
