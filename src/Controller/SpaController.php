<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Contracts\Translation\TranslatorInterface;

class SpaController extends AbstractController
{
    #[Route('/{vueRouting}', name: 'app_spa', requirements: ['vueRouting' => '^(?!api|_profiler|_wdt).*'], defaults: ['vueRouting' => null])]
    public function index(): Response {
        return $this->render('base.html.twig');
    }

//    #[Route('/api/test-full', name: 'api_test_full', methods: ['POST'])]
//    public function testFull(Request $request, TranslatorInterface $translator): JsonResponse
//    {
//        $data = json_decode($request->getContent(), true);
//        $amount = $data['amount'] ?? 0;
//
//        if ($amount <= 0) {
//            return new JsonResponse([
//                'error' => $translator->trans('expense.invalid_amount')
//            ], 400);
//        }
//
//        $message = $translator->trans('expense.added', [
//            '%amount%' => number_format($amount, 2),
//            '%date%' => date('d.m.Y')
//        ]);
//
//        return new JsonResponse(['message' => $message]);
//    }
}
