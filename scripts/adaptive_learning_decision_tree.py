"""
Árbol de decisión para aprendizaje adaptativo
Determina el siguiente ejercicio basado en el desempeño del usuario
"""

import json
from typing import List, Dict, Optional
from enum import Enum


class PerformanceLevel(Enum):
    """Niveles de desempeño del estudiante"""
    EXCELLENT = "excelente"  # 90-100%
    GOOD = "bueno"           # 70-89%
    AVERAGE = "regular"      # 50-69%
    POOR = "deficiente"      # 0-49%


class ExerciseType(Enum):
    """Tipos de ejercicios disponibles"""
    MULTIPLE_CHOICE = "opción-múltiple"
    FILL_BLANK = "completar"
    TRUE_FALSE = "verdadero-falso"
    MATCHING = "emparejar"
    PROBLEM_SOLVING = "resolución-problemas"


class DecisionNode:
    """Nodo en el árbol de decisión"""
    
    def __init__(
        self,
        condition: str,
        true_branch: Optional['DecisionNode'] = None,
        false_branch: Optional['DecisionNode'] = None,
        action: Optional[Dict] = None
    ):
        self.condition = condition
        self.true_branch = true_branch
        self.false_branch = false_branch
        self.action = action  # Acción a tomar si es nodo hoja


class AdaptiveLearningTree:
    """
    Árbol de decisión que adapta el contenido según el rendimiento
    """
    
    def __init__(self):
        self.root = self._build_decision_tree()
    
    def _build_decision_tree(self) -> DecisionNode:
        """
        Construye el árbol de decisión completo para adaptación
        
        Estructura del árbol:
        - ¿Nivel de dominio alto? (>80%)
          SI → ¿Racha de respuestas correctas? (últimas 3)
            SI → Incrementar dificultad, ofrecer desafío
            NO → Mantener dificultad, reforzar conceptos
          NO → ¿Nivel de dominio medio? (50-80%)
            SI → ¿Respuestas recientes correctas? (>50%)
              SI → Ejercicios variados del mismo nivel
              NO → Revisar mini-explicaciones
            NO → ¿Nivel bajo? (<50%)
              SI → Reducir dificultad, ejercicios guiados
              NO → Evaluación inicial necesaria
        """
        
        # Nodos hoja con acciones específicas
        action_challenge = DecisionNode(
            condition="leaf",
            action={
                "type": "incrementar_dificultad",
                "difficulty_increase": 1,
                "exercise_type": "resolución-problemas",
                "show_explanation": False,
                "message": "¡Excelente progreso! Prueba con un desafío mayor."
            }
        )
        
        action_reinforce = DecisionNode(
            condition="leaf",
            action={
                "type": "reforzar",
                "difficulty_increase": 0,
                "exercise_type": "opción-múltiple",
                "show_explanation": True,
                "message": "Sigues bien, practiquemos un poco más este concepto."
            }
        )
        
        action_varied = DecisionNode(
            condition="leaf",
            action={
                "type": "ejercicios_variados",
                "difficulty_increase": 0,
                "exercise_type": "mix",
                "show_explanation": False,
                "message": "Continuemos practicando con diferentes tipos de ejercicios."
            }
        )
        
        action_review = DecisionNode(
            condition="leaf",
            action={
                "type": "revisar_conceptos",
                "difficulty_increase": 0,
                "exercise_type": "completar",
                "show_explanation": True,
                "message": "Revisemos los conceptos clave antes de continuar."
            }
        )
        
        action_reduce = DecisionNode(
            condition="leaf",
            action={
                "type": "reducir_dificultad",
                "difficulty_increase": -1,
                "exercise_type": "verdadero-falso",
                "show_explanation": True,
                "message": "Vamos paso a paso. Aquí tienes ejercicios más sencillos."
            }
        )
        
        action_assess = DecisionNode(
            condition="leaf",
            action={
                "type": "evaluación_inicial",
                "difficulty_increase": 0,
                "exercise_type": "opción-múltiple",
                "show_explanation": True,
                "message": "Comencemos con una evaluación para conocer tu nivel."
            }
        )
        
        # Construir el árbol de abajo hacia arriba
        
        # Nivel bajo
        low_mastery_node = DecisionNode(
            condition="mastery_level < 50",
            true_branch=action_reduce,
            false_branch=action_assess
        )
        
        # Nivel medio - rama de respuestas recientes
        recent_correct_node = DecisionNode(
            condition="recent_accuracy > 50",
            true_branch=action_varied,
            false_branch=action_review
        )
        
        # Nivel medio
        medium_mastery_node = DecisionNode(
            condition="50 <= mastery_level <= 80",
            true_branch=recent_correct_node,
            false_branch=low_mastery_node
        )
        
        # Nivel alto - rama de racha
        streak_node = DecisionNode(
            condition="correct_streak >= 3",
            true_branch=action_challenge,
            false_branch=action_reinforce
        )
        
        # Raíz del árbol
        root = DecisionNode(
            condition="mastery_level > 80",
            true_branch=streak_node,
            false_branch=medium_mastery_node
        )
        
        return root
    
    def evaluate(
        self,
        mastery_level: float,
        recent_accuracy: float,
        correct_streak: int
    ) -> Dict:
        """
        Evalúa el árbol de decisión y retorna la acción recomendada
        
        Args:
            mastery_level: Nivel de dominio 0-100
            recent_accuracy: Precisión en los últimos ejercicios 0-100
            correct_streak: Racha de respuestas correctas consecutivas
        
        Returns:
            Diccionario con la acción recomendada
        """
        context = {
            "mastery_level": mastery_level,
            "recent_accuracy": recent_accuracy,
            "correct_streak": correct_streak
        }
        
        return self._traverse_tree(self.root, context)
    
    def _traverse_tree(self, node: DecisionNode, context: Dict) -> Dict:
        """Recorre el árbol de decisión hasta encontrar una acción"""
        
        # Si es nodo hoja, retornar la acción
        if node.action is not None:
            return node.action
        
        # Evaluar la condición
        condition_result = self._evaluate_condition(node.condition, context)
        
        # Seguir la rama correspondiente
        if condition_result:
            return self._traverse_tree(node.true_branch, context)
        else:
            return self._traverse_tree(node.false_branch, context)
    
    def _evaluate_condition(self, condition: str, context: Dict) -> bool:
        """Evalúa una condición del árbol"""
        
        if condition == "leaf":
            return True
        
        # Evaluar condiciones dinámicamente
        try:
            # Crear variables locales desde el contexto
            mastery_level = context["mastery_level"]
            recent_accuracy = context["recent_accuracy"]
            correct_streak = context["correct_streak"]
            
            # Evaluar la expresión
            return eval(condition)
        except:
            return False
    
    def get_performance_level(self, mastery_level: float) -> PerformanceLevel:
        """Determina el nivel de desempeño basado en el dominio"""
        if mastery_level >= 90:
            return PerformanceLevel.EXCELLENT
        elif mastery_level >= 70:
            return PerformanceLevel.GOOD
        elif mastery_level >= 50:
            return PerformanceLevel.AVERAGE
        else:
            return PerformanceLevel.POOR
    
    def recommend_next_topic(
        self,
        current_mastery: float,
        available_topics: List[Dict]
    ) -> Optional[Dict]:
        """
        Recomienda el siguiente tema basado en el dominio actual
        
        Args:
            current_mastery: Nivel de dominio del tema actual
            available_topics: Lista de temas disponibles
        
        Returns:
            Tema recomendado o None
        """
        if current_mastery < 70:
            # No avanzar hasta dominar el tema actual
            return None
        
        # Ordenar por dificultad
        sorted_topics = sorted(available_topics, key=lambda t: t.get("difficulty", 0))
        
        # Recomendar el tema menos difícil disponible
        return sorted_topics[0] if sorted_topics else None


# Ejecutar y probar
if __name__ == "__main__":
    tree = AdaptiveLearningTree()
    
    print("=== ÁRBOL DE DECISIÓN ADAPTATIVO ===\n")
    
    # Casos de prueba
    test_cases = [
        {
            "nombre": "Estudiante excelente con racha",
            "mastery_level": 90,
            "recent_accuracy": 95,
            "correct_streak": 4
        },
        {
            "nombre": "Estudiante intermedio estable",
            "mastery_level": 65,
            "recent_accuracy": 60,
            "correct_streak": 1
        },
        {
            "nombre": "Estudiante con dificultades",
            "mastery_level": 35,
            "recent_accuracy": 30,
            "correct_streak": 0
        },
        {
            "nombre": "Estudiante mejorando",
            "mastery_level": 75,
            "recent_accuracy": 80,
            "correct_streak": 2
        }
    ]
    
    for case in test_cases:
        print(f"📊 {case['nombre']}")
        print(f"   Dominio: {case['mastery_level']}%")
        print(f"   Precisión reciente: {case['recent_accuracy']}%")
        print(f"   Racha: {case['correct_streak']}")
        
        action = tree.evaluate(
            case["mastery_level"],
            case["recent_accuracy"],
            case["correct_streak"]
        )
        
        print(f"   ✅ Acción recomendada: {action['type']}")
        print(f"   💬 {action['message']}")
        print(f"   📝 Tipo de ejercicio: {action['exercise_type']}")
        print()
